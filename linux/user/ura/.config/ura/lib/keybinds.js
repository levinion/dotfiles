// @ts-check

/**
 * @param {import("ura").ExtensionAPI} ura
 * @param {import("ura").LayoutApi} layout
 */
export default function (ura, layout) {
	const focused = () => ura.window.focused();
	const output = () => ura.output.focused();

	ura.registerKeybinds({
		// apps
		"super+t": () => ura.spawn(["gritty", "-e", "tmux"]),
		"super+b": () => ura.spawn("firefox-nightly"),
		"super+e": () => ura.spawn(["gritty", "--class", "yazi", "-e", "yazi"]),
		"super+space": () =>
			ura.spawn(["gritty", "--class", "fzfmenu", "-e", "fzfmenu"]),
		"super+m": () =>
			ura.spawn(["gritty", "--class", "fzfmenu", "-e", "fzfmenu", "-q", "m "]),

		// session
		"super+shift+r": () => ura.reload(),
		"super+shift+e": () => ura.quit(),
		"super+shift+s": () => ura.spawn(["dms", "ipc", "call", "lock", "lock"]),

		// window
		"super+q": () => focused()?.close(),
		"alt+space": () => focused()?.toggleFloating(),
		"super+f": () => focused()?.toggleFullscreen(),
		"super+shift+f": () => layout.toggle("monocle"),
		"super+shift+m": () => focused()?.setTags([]),

		// layout
		"super+h": () => layout.focus("left"),
		"super+j": () => layout.focus("down"),
		"super+k": () => layout.focus("up"),
		"super+l": () => layout.focus("right"),
		"super+shift+h": () => layout.swap("left"),
		"super+shift+j": () => layout.swap("down"),
		"super+shift+k": () => layout.swap("up"),
		"super+shift+l": () => layout.swap("right"),
		"super+left": () => layout.dispatch("shrink", 0.1),
		"super+right": () => layout.dispatch("expand", 0.1),

		// tags
		"ctrl+left, super+wheel_up": () => output()?.prevIndex(),
		"ctrl+right, super+wheel_down": () => output()?.nextIndex(),
		"ctrl+shift+left, super+shift+wheel_up": () =>
			focused()?.prevIndex({ follow: true }),
		"ctrl+shift+right, super+shift+wheel_down": () =>
			focused()?.nextIndex({ follow: true }),
		"ctrl+alt+left, super+mouse_side": () => output()?.prevNamespace(),
		"ctrl+alt+right, super+mouse_extra": () => output()?.nextNamespace(),
		...Object.fromEntries(
			Array.from({ length: 10 }, (_, i) => i + 1).flatMap((index) => {
				const key = index === 10 ? "0" : String(index);
				/** @type {[string, () => void][]} */
				return [
					[`super+${key}`, () => output()?.setIndex(index)],
					[
						`super+ctrl+${key}`,
						() => focused()?.setIndex(index, { follow: true }),
					],
				];
			}),
		),

		// screenshots
		"super+shift+3": () =>
			ura.shell("dms screenshot full --no-clipboard -d ~/Pictures/Catch"),
		"super+shift+4": () =>
			ura.shell(
				"dms screenshot region --no-confirm --no-clipboard -d ~/Pictures/Catch",
			),
		"super+ctrl+shift+3": () => ura.shell("dms screenshot full --no-file"),
		"super+ctrl+shift+4": () =>
			ura.shell("dms screenshot region --no-confirm --no-file"),
		"super+shift+o": () =>
			ura.shell(
				'pkill -SIGINT -x wf-recorder || (mkdir -p ~/Videos/wf-recorder && wf-recorder -a -m matroska -f /dev/stdout -y | ffmpeg -i - -c copy -y ~/Videos/wf-recorder/"$(date +%Y-%m-%d-%H_%M_%S)".mp4)',
			),

		// media
		XF86AudioRaiseVolume: () =>
			ura.spawn(["dms", "ipc", "call", "audio", "increment", "5"]),
		XF86AudioLowerVolume: () =>
			ura.spawn(["dms", "ipc", "call", "audio", "decrement", "5"]),
		XF86MonBrightnessUp: () =>
			ura.spawn(["dms", "ipc", "call", "brightness", "increment", "5", ""]),
		XF86MonBrightnessDown: () =>
			ura.spawn(["dms", "ipc", "call", "brightness", "decrement", "5", ""]),

		"super+mouse_left": () => {
			const win = ura.window.atCursor();
			if (win?.floating) {
				win.focus();
				win.beginMove();
			}
		},
		"super+mouse_right": () => {
			const win = ura.window.atCursor();
			if (win?.floating) {
				win.focus();
				win.beginResize();
			}
		},
	});
}
