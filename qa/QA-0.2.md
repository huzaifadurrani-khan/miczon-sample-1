# QA 0.2 (2027-01-01)
Tested in Chromium on one Windows computer, built files: links on all 7 pages, 8 logic tests, 28 + 34 behaviour tests, every page at 14 window sizes (320 to 2560 wide), axe scan of every page on desktop and phone with all jobs open. Scrolling on the four new pages: about 60 frames a second, longest pause 67 ms.

Also opened the four new pages in Firefox 115 and WebKit 17 at one desktop size: no script errors, no sideways scrolling.

Found and fixed: the heading on Careers lay invisibly over "Send my CV / Pitch an idea" and swallowed clicks; "You stop paying" missing from the chart.

0.3, new team photos: the whole suite again, plus the axe scan of Life here and Careers. The 0.2 note about small, soft team photos now only holds for the mango party.

Known: real phones and the newest Firefox and Safari are not tested. Jobs open without animation in older browsers. The team photos are small and look a little soft on large screens. Everything listed as known in QA-0.1.md still holds.

Open: whether apps with few downloads (50+, 500+) should be on the chart; 500 million downloads on Home and Services is much higher than the counts on Apps add up to. The forms need a real service.
