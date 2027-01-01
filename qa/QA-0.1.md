# QA 0.1 (2027-01-01)
Tested in Chromium on one Windows computer: built files, 3 logic tests, 28 behaviour tests, all pages at 14 window sizes (320 to 2560 wide), axe scan on desktop and phone. See "Known" for what was not covered.

Also opened all three pages in Firefox and WebKit from 2023 (Playwright 1.37) at one desktop size: no script errors, no sideways scrolling, kite moves. Newest versions not tested.

Found and fixed: the moving kite was cut off on the right (a srcset image reports a scaled width; a test now covers it); small print over the hand; the game's kite over its text on phones; the email too wide at 320; long pauses when photos scrolled in.

Known: on a first visit the home page can pause up to about 0.25 s while photos unpack. Real phones are not tested. The logo is a small PNG and looks soft on sharp screens.

Open: reply times, project times and "An hour, free" are examples and need Miczon's agreement. The figures come from miczon.com and need confirming. The forms need a real service.
