# Featured Projects Centering - TODO

## Plan: Update Featured Projects to 3 columns on desktop

### Tasks:
- [x] Analyze current Featured Projects section layout
- [x] Create plan for centering with 3 columns on desktop
- [x] Update grid classes in Home.js from `lg:grid-cols-4` to `lg:grid-cols-3`
- [x] Add centering classes to improve layout
- [ ] Test responsive behavior (2 cols mobile → 3 cols desktop)
- [ ] Verify proper spacing and alignment

### Files Edited:
- [x] `src/pages/Home.js` - Featured Projects section grid container

### Changes Made:
- [x] Changed from `grid grid-cols-2 lg:grid-cols-4 gap-8` to `grid grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center`
- [x] This now displays 2 columns on mobile/tablet and 3 centered columns on desktop
- [x] Added `justify-items-center` to center each grid item within its column

### Result:
The Featured Projects section now displays 3 centered columns on desktop (lg screens and above) and maintains 2 columns on mobile/tablet devices. The `justify-items-center` class ensures each project card is centered within its grid cell.
