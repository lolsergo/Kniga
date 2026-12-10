package main

import (
	"archive/zip"
	"bytes"
	_ "embed"
	"fmt"
	"io"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path"
	"path/filepath"
	"runtime"
	"strings"
)

//go:embed site.zip
var packed []byte

func main() {
	dir, err := unpack()
	if err != nil {
		os.Exit(1)
	}
	defer os.RemoveAll(dir)

	listener, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		os.Exit(1)
	}

	server := &http.Server{
		Handler: http.FileServer(http.Dir(dir)),
	}
	go server.Serve(listener)

	url := "http://" + listener.Addr().String()
	fmt.Fprintln(os.Stdout, url)
	if os.Getenv("NA_POLYAH_HEADLESS") != "1" {
		openBrowser(url)
	}
	waitUntilClosed()
	server.Close()
}

func unpack() (string, error) {
	reader, err := zip.NewReader(bytes.NewReader(packed), int64(len(packed)))
	if err != nil {
		return "", err
	}
	dir, err := os.MkdirTemp("", "na-polyah-")
	if err != nil {
		return "", err
	}
	for _, file := range reader.File {
		name := path.Clean(file.Name)
		if name == "." || name == ".." || strings.HasPrefix(name, "../") {
			continue
		}
		target := filepath.Join(dir, filepath.FromSlash(name))
		if file.FileInfo().IsDir() {
			if err := os.MkdirAll(target, 0o755); err != nil {
				return "", err
			}
			continue
		}
		if err := os.MkdirAll(filepath.Dir(target), 0o755); err != nil {
			return "", err
		}
		source, err := file.Open()
		if err != nil {
			return "", err
		}
		output, err := os.Create(target)
		if err != nil {
			source.Close()
			return "", err
		}
		_, copyErr := io.Copy(output, source)
		closeErr := output.Close()
		source.Close()
		if copyErr != nil {
			return "", copyErr
		}
		if closeErr != nil {
			return "", closeErr
		}
	}
	return dir, nil
}

func openBrowser(url string) {
	var command *exec.Cmd
	switch runtime.GOOS {
	case "windows":
		command = exec.Command("rundll32", "url.dll,FileProtocolHandler", url)
	case "darwin":
		command = exec.Command("open", url)
	default:
		command = exec.Command("xdg-open", url)
	}
	_ = command.Start()
}
