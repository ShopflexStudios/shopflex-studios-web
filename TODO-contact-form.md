# Contact Form Replacement - TODO

## Plan: Replace Google Form with Formspree Form

### Tasks:
- [ ] Remove Google Form iframe and related loading logic
- [ ] Convert provided HTML form to React JSX
- [ ] Style form to match existing dark theme
- [ ] Test form submission functionality
- [ ] Verify responsive design

### Files to Edit:
- [ ] `src/pages/Contact.js` - Contact form section

### Changes Needed:
- Remove lazy loading, loading spinners, and error handling for Google Form
- Replace with Formspree form HTML converted to JSX
- Add appropriate styling classes
- Ensure form works with Formspree submission

### Form Details:
- Action URL: https://formspree.io/f/xandqzqj
- Method: POST
- Includes anti-bot protection and subject line
- Multiple sections with various field types
