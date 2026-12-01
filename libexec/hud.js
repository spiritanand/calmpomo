ObjC.import('Cocoa')

function run(argv) {
  const msg = argv[0] || 'Break'
  const seconds = Number(argv[1]) || 3
  $.NSApplication.sharedApplication.setActivationPolicy(1)

  const font = $.NSFont.systemFontOfSizeWeight(15, 0.23)
  const label = $.NSTextField.labelWithString(msg)
  label.font = font
  label.textColor = $.NSColor.whiteColor
  label.sizeToFit
  const screen = $.NSScreen.mainScreen.visibleFrame
  // a long label would otherwise push the panel past the screen edges
  const tw = Math.min(label.frame.size.width, screen.size.width * 0.8), th = label.frame.size.height
  label.lineBreakMode = 4
  label.setFrameSize($.NSMakeSize(tw, th))
  const w = Math.ceil(tw) + 44, h = 40

  const x = screen.origin.x + (screen.size.width - w) / 2
  const y = screen.origin.y + screen.size.height * 0.1

  // 128 = non-activating panel, so the HUD never steals focus from what you're typing in
  const win = $.NSPanel.alloc.initWithContentRectStyleMaskBackingDefer($.NSMakeRect(x, y, w, h), 128, 2, false)
  win.level = 25
  win.opaque = false
  win.backgroundColor = $.NSColor.clearColor
  win.hasShadow = true
  win.ignoresMouseEvents = true
  win.collectionBehavior = 1 | 16 | 256
  win.appearance = $.NSAppearance.appearanceNamed($.NSAppearanceNameVibrantDark)

  const fx = $.NSVisualEffectView.alloc.initWithFrame($.NSMakeRect(0, 0, w, h))
  fx.material = 13
  fx.state = 1
  fx.blendingMode = 0
  fx.wantsLayer = true
  fx.layer.cornerRadius = 12
  fx.layer.masksToBounds = true
  label.setFrameOrigin($.NSMakePoint((w - tw) / 2, (h - th) / 2))
  fx.addSubview(label)
  win.contentView = fx

  const spin = (s) => $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(s))
  win.alphaValue = 0
  win.orderFrontRegardless
  for (let i = 1; i <= 8; i++) { win.alphaValue = i / 8; spin(0.02) }
  spin(seconds)
  for (let i = 7; i >= 0; i--) { win.alphaValue = i / 8; spin(0.03) }
  win.close
}
