//go:build !windows

package main

func waitUntilClosed() {
	select {}
}
