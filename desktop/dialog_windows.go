//go:build windows

package main

import (
	"syscall"
	"unsafe"
)

func waitUntilClosed() {
	user32 := syscall.NewLazyDLL("user32.dll")
	messageBox := user32.NewProc("MessageBoxW")
	title, _ := syscall.UTF16PtrFromString("На полях")
	text, _ := syscall.UTF16PtrFromString("Блокнот открыт в браузере.\n\nЧерновики остаются в этом браузере. Нажми OK, когда закончишь: программа закроется.")
	const flags = 0x40 | 0x10000 | 0x40000
	messageBox.Call(0, uintptr(unsafe.Pointer(text)), uintptr(unsafe.Pointer(title)), uintptr(flags))
}
