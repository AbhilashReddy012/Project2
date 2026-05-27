import fs from 'fs';
import PDFDocument from 'pdfkit';

const pdfPath = './ui_ux_documentation.pdf';

// Initialize PDF Document with professional margins
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 55, bottom: 55, left: 50, right: 50 },
  bufferPages: true
});

const writeStream = fs.createWriteStream(pdfPath);
doc.pipe(writeStream);

// Theme Colors (Hex)
const C_PRIMARY = '#0066ff';
const C_PRIMARY_LIGHT = '#eff6ff';
const C_SLATE_DARK = '#1e293b';
const C_SLATE_BLACK = '#0f172a';
const C_MUTED = '#64748b';
const C_BORDER = '#e2e8f0';
const C_SUCCESS = '#16a34a';
const C_WARNING = '#ff9f00';
const C_INFO = '#0055ff';

// Page Geometry
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const CONTENT_W = 495.28;

// ----------------------------------------------------
// 1. PAGE HEADER / FOOTER MASTER SYSTEM
// ----------------------------------------------------
const applyHeaderFooter = (pdf, title) => {
  pdf.save();
  // Header line
  pdf.lineWidth(0.5).strokeColor(C_BORDER);
  pdf.lineCap('square').moveTo(50, 42).lineTo(545.28, 42).stroke();
  
  // Header Text
  pdf.fillColor(C_MUTED)
     .font('Helvetica-Bold')
     .fontSize(8)
     .text('SHOPPER FRONTEND INTERFACE SPECIFICATION', 50, 28)
     .font('Helvetica')
     .text(title.toUpperCase(), 350, 28, { align: 'right', width: 195 });

  // Footer divider line
  pdf.lineWidth(0.5).strokeColor(C_BORDER);
  pdf.lineCap('square').moveTo(50, 800).lineTo(545.28, 800).stroke();

  // Footer text
  pdf.fillColor(C_MUTED)
     .font('Helvetica')
     .fontSize(7.5)
     .text('CONFIDENTIAL | LEAPX PRODUCT DEVELOPMENT GROUP', 50, 808)
     .text(`SPEC VERSION: 1.2`, 510, 808, { align: 'right', width: 35 });
  pdf.restore();
};

// ----------------------------------------------------
// PAGE 1: COVER PAGE
// ----------------------------------------------------

// Slate background banner fill
doc.rect(0, 0, PAGE_W, 260).fill(C_SLATE_BLACK);

// Draw primary blue vertical accent line
doc.rect(48, 60, 4, 140).fill(C_PRIMARY);

// Logo Block
doc.fillColor('#ffffff')
   .font('Helvetica-Bold')
   .fontSize(32)
   .text('SHOPPER', 70, 65, { letterSpacing: 1 });

// Subtitle
doc.fillColor('#94a3b8')
   .font('Helvetica')
   .fontSize(12)
   .text('MASTER UI/UX INTERFACE DESIGN MANUAL', 70, 108);

// Major Title
doc.fillColor('#ffffff')
   .font('Helvetica-Bold')
   .fontSize(22)
   .text('Visual Layout & Spacing Specification', 70, 142, { lineGap: 6 });

doc.fillColor('#cbd5e1')
   .font('Helvetica')
   .fontSize(13)
   .text('A Self-Contained Implementation Blueprint for Technical Teams', 70, 195);

// Main Body Introduction
doc.y = 310;

doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(16)
   .text('About This Manual', 50, 310);

doc.rect(50, 332, 495, 1).fill(C_BORDER);

doc.fillColor(C_MUTED)
   .font('Helvetica')
   .fontSize(10.5)
   .text(
     'This technical specification outlines the exact pixel-perfect layouts, typography configurations, ' +
     'spacing grids, margins, paddings, interactive color variables, and SVG animations that make up ' +
     'the Shopper e-commerce frontend. \n\n' +
     'Designed specifically for off-site frontend engineers and design quality assurance leads, this document is ' +
     'completely self-contained. It details all parameters in absolute pixel values, eliminating any need ' +
     'to reference raw source code during implementation or review.',
     50,
     345,
     { width: 495, lineGap: 5 }
   );

// Callout Box
doc.rect(50, 480, 495, 62).fill(C_PRIMARY_LIGHT);
doc.rect(50, 480, 3, 62).fill(C_PRIMARY);
doc.fillColor(C_PRIMARY)
   .font('Helvetica-Bold')
   .fontSize(10.5)
   .text('IMPORTANT SECURITY COMPLIANCE NOTE', 65, 492);
doc.fillColor(C_SLATE_DARK)
   .font('Helvetica')
   .fontSize(9.5)
   .text('All code logic, APIs, and state machines are omitted in this manual to preserve source code privacy.', 65, 512);

// Swish cover graphic
doc.strokeColor(C_PRIMARY).lineWidth(1.5);
doc.path('M 50 680 Q 200 700 300 640 T 545 660').stroke();

doc.fillColor(C_MUTED)
   .font('Helvetica-Bold')
   .fontSize(9)
   .text('LEAPX PRODUCT GROUP', 50, 740);
doc.font('Helvetica')
   .fontSize(8.5)
   .text('Draft Version: 1.2  |  Distribution: Shared Technical Teams  |  PDF Generated Live', 50, 755);

// ----------------------------------------------------
// PAGE 2: BRAND COLOR SYSTEM & SPACING TOKENS
// ----------------------------------------------------
doc.addPage();
applyHeaderFooter(doc, '1. Colors & Spacing Scales');
doc.y = 70;

doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('1.1 Core Brand Color Specification');
doc.rect(50, 88, CONTENT_W, 1).fill(C_BORDER);

// Helper function to draw gorgeous color swatch rows
const drawColorSwatch = (pdf, name, hex, usage, y) => {
  pdf.save();
  // Draw color block card
  pdf.rect(50, y, 40, 24).fill(hex);
  pdf.rect(50, y, 40, 24).strokeColor(C_BORDER).lineWidth(0.5).stroke();

  // Name and Hex
  pdf.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(10).text(name, 105, y + 2);
  pdf.fillColor(C_MUTED).font('Courier').fontSize(9.5).text(hex, 105, y + 14);

  // Usage description
  pdf.fillColor(C_SLATE_DARK).font('Helvetica').fontSize(9).text(usage, 215, y + 4, { width: 330, lineGap: 2 });
  pdf.restore();
};

let startY = 105;
drawColorSwatch(doc, 'Primary Electric Blue', '#0066FF', 'Brand logo, search focus rings, active checkbox ticks, progress indicators.', startY);
drawColorSwatch(doc, 'Royal Blue Action', '#0055FF', 'Core background for all main "Buy Now" button states across the grids.', startY + 35);
drawColorSwatch(doc, 'Cobalt blue Gradient', '#2563EB', 'Fires dynamically for the "Go to Cart" button, transitions to #1D4ED8.', startY + 70);
drawColorSwatch(doc, 'Slate Dark (Charcoal)', '#1E293B', 'Dashed dropzone borders, card dividers, dark inactive checkout headings.', startY + 105);
drawColorSwatch(doc, 'Slate Deep Black', '#0F172A', 'Primary card titles, typography headings, main buttons hover highlights.', startY + 140);
drawColorSwatch(doc, 'Text Muted Slate', '#64748B', 'Crossed-out original pricing values, specs captions, supporting notes.', startY + 175);
drawColorSwatch(doc, 'Success Emerald Green', '#16A34A', 'Order success splash overlays, free badges, verified OTP success highlights.', startY + 210);
drawColorSwatch(doc, 'Orange Highlight Gold', '#FF9F00', 'Ratings count stars, exchange coin tokens, special bank discount cards.', startY + 245);

// Spacing Tokens Section
doc.y = 415;
doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('1.2 Absolute Spacing Grid (8px Scale)');
doc.rect(50, 433, CONTENT_W, 1).fill(C_BORDER);

// Draw Spacing Table Header
const tableY = 450;
doc.rect(50, tableY, CONTENT_W, 20).fill(C_SLATE_DARK);
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(9);
doc.text('TOKEN NAME', 60, tableY + 6);
doc.text('PIXEL SIZE', 170, tableY + 6);
doc.text('REM EQUIVALENT', 280, tableY + 6);
doc.text('VISUAL LAYOUT USAGE & APPLICATION', 380, tableY + 6);

// Table Rows
const spacingRows = [
  ['xxs', '4px', '0.25rem', 'Rating badge padding, rating tag margins.'],
  ['xs', '8px', '0.50rem', 'Internal card margins, button horizontal icon gaps.'],
  ['sm', '12px', '0.75rem', 'Form field gaps, product category tags vertical margins.'],
  ['md', '16px', '1.00rem', 'Product grid gaps, default sidebar list horizontal padding.'],
  ['lg', '24px', '1.50rem', 'Desktop page side gutters, primary card layout paddings.'],
  ['xl', '32px', '2.00rem', 'Section vertical offsets, checkout headers spacing.'],
  ['xxl', '48px', '3.00rem', 'Empty cart state spacing, main carousel bottom margins.']
];

let rowY = tableY + 20;
doc.font('Helvetica').fontSize(8.5);
for (let r = 0; r < spacingRows.length; r++) {
  const bg = (r % 2 === 0) ? '#ffffff' : C_PRIMARY_LIGHT;
  doc.rect(50, rowY, CONTENT_W, 20).fill(bg);

  // Draw borders
  doc.strokeColor(C_BORDER).lineWidth(0.5);
  doc.lineCap('square').moveTo(50, rowY).lineTo(545.28, rowY).stroke();

  doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').text(spacingRows[r][0], 60, rowY + 6);
  doc.font('Courier').text(spacingRows[r][1], 170, rowY + 6);
  doc.font('Courier').text(spacingRows[r][2], 280, rowY + 6);
  doc.font('Helvetica').text(spacingRows[r][3], 380, rowY + 6);
  rowY += 20;
}
doc.strokeColor(C_BORDER).lineWidth(1.0).rect(50, tableY, CONTENT_W, 160).stroke();

// ----------------------------------------------------
// PAGE 3: CATEGORY NAV BAR & LAUNCH PASTEL GRADIENTS
// ----------------------------------------------------
doc.addPage();
applyHeaderFooter(doc, '2. Category Bar & Pastel Gradients');
doc.y = 70;

doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('2.1 Category Bar Icon Row');
doc.rect(50, 88, CONTENT_W, 1).fill(C_BORDER);

doc.fillColor(C_MUTED)
   .font('Helvetica')
   .fontSize(10)
   .text(
     'The category icons are aligned horizontally inside a white-backed rounded panel that rests directly beneath the global header banner. It sits edge-to-edge spanning the full width of the 1400px page grid.',
     50,
     100,
     { width: CONTENT_W, lineGap: 3.5 }
   );

// Grid Mockup parameters
doc.y += 10;
const cardPillY = doc.y;
doc.rect(50, cardPillY, CONTENT_W, 58).fill('#ffffff');
doc.rect(50, cardPillY, CONTENT_W, 58).strokeColor(C_BORDER).lineWidth(1).stroke();

// Draw mockup pills
const drawPillMockup = (pdf, label, x, hex) => {
  pdf.fillColor(hex).circle(x, cardPillY + 24, 15).fill();
  pdf.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(8.5).text(label, x - 25, cardPillY + 44, { width: 50, align: 'center' });
};
drawPillMockup(doc, 'Mobiles', 95, '#fee2e2');
drawPillMockup(doc, 'Electronics', 175, '#ede9fe');
drawPillMockup(doc, 'Appliances', 255, '#dcfce7');
drawPillMockup(doc, 'Fashion', 335, '#fce7f3');
drawPillMockup(doc, 'Home', 415, '#fef3c7');
drawPillMockup(doc, 'Furniture', 495, '#cffafe');

// Section 2.2 Category Pastel Gradients Specs
doc.y = cardPillY + 80;
doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('2.2 Dynamic Launch Gradients (Color Theory Mapped)');
doc.rect(50, doc.y + 6, CONTENT_W, 1).fill(C_BORDER);

// Helper for Category Panels
const drawCategoryPanel = (pdf, title, gradientStr, bgHex1, bgHex2, usage, y) => {
  pdf.save();
  // Card outer box
  pdf.rect(50, y, CONTENT_W, 36).fill('#ffffff');
  pdf.rect(50, y, CONTENT_W, 36).strokeColor(C_BORDER).lineWidth(0.5).stroke();

  // Swatch gradient pill representation
  pdf.rect(58, y + 8, 45, 20).fill(bgHex1);
  pdf.rect(75, y + 8, 28, 20).fill(bgHex2);
  pdf.rect(58, y + 8, 45, 20).strokeColor(C_BORDER).lineWidth(0.5).stroke();

  // Text
  pdf.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(9.5).text(title, 115, y + 8);
  pdf.fillColor(C_MUTED).font('Courier').fontSize(8.5).text(gradientStr, 115, y + 20);
  pdf.fillColor(C_SLATE_DARK).font('Helvetica').fontSize(8.5).text(usage, 305, y + 10, { width: 230, lineGap: 1 });
  pdf.restore();
};

let gradY = doc.y + 18;
drawCategoryPanel(doc, 'Mobiles', 'linear-gradient(#ffedd5, #fee2e2)', '#ffedd5', '#fee2e2', 'Fired dynamically for Samsung, Apple, Motorola, Realme brand cells.', gradY);
drawCategoryPanel(doc, 'Electronics', 'linear-gradient(#e0f2fe, #ede9fe)', '#e0f2fe', '#ede9fe', 'Applied for laptops, headsets, sound systems and smart monitors.', gradY + 44);
drawCategoryPanel(doc, 'Appliances', 'linear-gradient(#dcfce7, #f0fdf4)', '#dcfce7', '#f0fdf4', 'Mappped to vacuums, refrigerators, high-tech ovens and purifiers.', gradY + 88);
drawCategoryPanel(doc, 'Fashion', 'linear-gradient(#fce7f3, #fae8ff)', '#fce7f3', '#fae8ff', 'Applied for denims, hoodies, active t-shirts and seasonal attire.', gradY + 132);
drawCategoryPanel(doc, 'Home Utility', 'linear-gradient(#fef3c7, #fffbeb)', '#fef3c7', '#fffbeb', 'Assigned for kitchen sets, decors, organizing files, and oils.', gradY + 176);
drawCategoryPanel(doc, 'Furniture', 'linear-gradient(#cffafe, #e0f2fe)', '#cffafe', '#e0f2fe', 'Unveiled for premium desks, ergonomic recliners, and wood sets.', gradY + 220);
drawCategoryPanel(doc, 'Grocery / Fresh', 'linear-gradient(#d1fae5, #ecfdf5)', '#d1fae5', '#ecfdf5', 'Applied for mints, fresh tea bags, and breakfast grocery boxes.', gradY + 264);

// ----------------------------------------------------
// PAGE 4: STANDARD PRODUCT CARD SPECS
// ----------------------------------------------------
doc.addPage();
applyHeaderFooter(doc, '3. Standard Product Card Spec');
doc.y = 70;

doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('3.1 Product Card Structure & Blueprints');
doc.rect(50, 88, CONTENT_W, 1).fill(C_BORDER);

// Draw Mockup Card
const mockupX = 50;
const mockupY = 105;
const cardW = 200;
const cardH = 265;

doc.rect(mockupX, mockupY, cardW, cardH).fill('#f8fafc');
doc.rect(mockupX, mockupY, cardW, cardH).strokeColor(C_BORDER).lineWidth(1.5).stroke();

// Image placeholder
doc.rect(mockupX + 15, mockupY + 15, cardW - 30, 95).fill('#e2e8f0');
doc.fillColor(C_MUTED).font('Helvetica-Bold').fontSize(8.5).text('PRODUCT IMAGE COVER', mockupX + 45, mockupY + 55);

// Title text
doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(10.5).text('Premium Smartphone Pro', mockupX + 15, mockupY + 125);
// Specs text
doc.fillColor(C_MUTED).font('Helvetica').fontSize(8).text('Snapdragon 8 Gen 3 • 12GB RAM • OLED', mockupX + 15, mockupY + 140, { width: cardW - 30 });
// Rating pill
doc.fillColor(C_WARNING).rect(mockupX + 15, mockupY + 162, 38, 12).fill();
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(7.5).text('★ 4.8', mockupX + 22, mockupY + 165);

// Pricing row
doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(12).text('₹79,999', mockupX + 15, mockupY + 185);
doc.fillColor(C_MUTED).font('Helvetica').fontSize(8).text('₹89,999', mockupX + 70, mockupY + 188, { lineThrough: true });
doc.fillColor(C_SUCCESS).font('Helvetica-Bold').fontSize(8).text('11% OFF', mockupX + 115, mockupY + 188);

// Buttons
doc.rect(mockupX + 15, mockupY + 215, cardW/2 - 20, 28).fill(C_PRIMARY); // Add to Cart
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(7.5).text('Add To Cart', mockupX + 22, mockupY + 225);

doc.rect(mockupX + cardW/2 + 5, mockupY + 215, cardW/2 - 20, 28).fill(C_INFO); // Buy Now
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(7.5).text('Buy Now', mockupX + cardW/2 + 15, mockupY + 225);

// Spec descriptions on the right
const descX = 270;
let textY = 110;

const drawBlueprintLine = (pdf, label, value) => {
  pdf.fillColor(C_PRIMARY).font('Helvetica-Bold').fontSize(9.5).text(label.toUpperCase(), descX, textY);
  pdf.fillColor(C_SLATE_DARK).font('Helvetica').fontSize(8.5).text(value, descX, textY + 13, { width: 275, lineGap: 2.5 });
  textY += 38;
};

drawBlueprintLine(doc, '1. Card Title Heading', 'Font: Inter | Size: 17px (1.05rem) | Weight: 800 (Bold) | Color: Slate Deep Black (#0F172A) | Bottom Margin: 8px.');
drawBlueprintLine(doc, '2. Hardware Specifications', 'Font: Inter | Size: 13px (0.85rem) | Weight: 400 | Color: Muted Slate (#64748B) | Line Height: 1.4 | Bottom Margin: 12px | Max 2 lines.');
drawBlueprintLine(doc, '3. Rating Pill Badge', 'Font: Inter | Size: 11px (0.70rem) | Color: Orange Gold (#FF9F00) | Background Fill: Warm Peach (#FFFBEB) | Padding: 2px top/bottom, 6px left/right.');
drawBlueprintLine(doc, '4. Special Price Heading', 'Font: Outfit | Size: 20px (1.25rem) | Weight: 800 | Color: Slate Deep Black (#0F172A) | Original Price is struck out using Helvetica 13px line-through.');
drawBlueprintLine(doc, '5. Action Buttons (Grid)', 'Font: Inter | Size: 13px (0.85rem) | Weight: 800 (Extra Bold) | Height: 40px | Corner Radius: 8px. Add to Cart uses #0066FF. Buy Now uses #0055FF.');
drawBlueprintLine(doc, '6. Shopping Cart Icon', 'Icon Type: Lucide ShoppingBag | Absolute Size: 15px | Stroke Line Weight: 2.2 | Margin Right: 6px | Color: Solid White (#FFFFFF).');

// ----------------------------------------------------
// PAGE 5: CHECKOUT PAGE & SIDEBAR SPECIFICATIONS
// ----------------------------------------------------
doc.addPage();
applyHeaderFooter(doc, '4. Checkout & Sidebar Blueprints');
doc.y = 70;

doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('4.1 Sticky Summary Sidebar Cards');
doc.rect(50, 88, CONTENT_W, 1).fill(C_BORDER);

doc.fillColor(C_MUTED)
   .font('Helvetica')
   .fontSize(9.5)
   .text(
     'To enhance user reassurance, the Checkout Page displays a permanent sticky right-hand summary column housing ' +
     'two essential cards: "Items in Order" and "Price Details". These remain pinned as shipping/payment steps advance.',
     50,
     100,
     { width: CONTENT_W, lineGap: 3.5 }
   );

// Items in Order Card specs
let cardY = 145;
doc.rect(50, cardY, 235, 120).fill('#ffffff');
doc.rect(50, cardY, 235, 120).strokeColor(C_BORDER).lineWidth(1).stroke();
doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(9.5).text('ITEMS IN ORDER', 62, cardY + 12);
doc.rect(62, cardY + 26, 210, 1).fill(C_BORDER);

// Mock item row
doc.rect(62, cardY + 36, 24, 24).fill('#e2e8f0');
doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(8.5).text('iPhone 15 Pro Max', 96, cardY + 38);
doc.fillColor(C_MUTED).font('Helvetica').fontSize(8).text('Qty: 1 | Black Titanium', 96, cardY + 50);
doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(8.5).text('₹1,44,900', 96, cardY + 70);

// Price Details Card Mockup
doc.rect(310, cardY, 235, 120).fill('#ffffff');
doc.rect(310, cardY, 235, 120).strokeColor(C_BORDER).lineWidth(1).stroke();
doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(9.5).text('PRICE DETAILS', 322, cardY + 12);
doc.rect(322, cardY + 26, 210, 1).fill(C_BORDER);

// Mock price rows
doc.fillColor(C_MUTED).font('Helvetica').fontSize(8).text('Delivery Charges', 322, cardY + 38);
doc.fillColor(C_MUTED).font('Helvetica').fontSize(8).text('~~₹49~~', 450, cardY + 38, { lineThrough: true });
doc.fillColor(C_SUCCESS).font('Helvetica-Bold').fontSize(8.5).text('FREE', 495, cardY + 38);

doc.fillColor(C_MUTED).font('Helvetica').fontSize(8).text('Secured Packaging Fee', 322, cardY + 54);
doc.fillColor(C_MUTED).font('Helvetica').fontSize(8).text('~~₹39~~', 450, cardY + 54, { lineThrough: true });
doc.fillColor(C_SUCCESS).font('Helvetica-Bold').fontSize(8.5).text('FREE', 495, cardY + 54);

doc.rect(322, cardY + 74, 210, 1).fill(C_BORDER);
doc.fillColor(C_SLATE_BLACK).font('Helvetica-Bold').fontSize(9.5).text('Total Amount', 322, cardY + 84);
doc.text('₹1,44,900', 480, cardY + 84);

// Spacing specs
doc.y = cardY + 135;
doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('4.2 Card Spacing & Typography Blueprint (Sidebar)');
doc.rect(50, doc.y + 6, CONTENT_W, 1).fill(C_BORDER);

textY = doc.y + 18;
drawBlueprintLine(doc, '1. Sidebar Card Container', 'Padding: 1.5rem (24px) on all four sides. Corners: 16px (1rem). Border: 1px solid #E2E8F0. Shadow: 0 10px 30px rgba(0,0,0,0.03). Space-between columns.');
drawBlueprintLine(doc, '2. Sidebar Card Heading', 'Font: Outfit | Size: 17px (1.05rem) | Weight: 800 (Bold) | Color: Slate Deep Black (#0F172A) | Bottom Margin: 16px. Division line sits 12px below text.');
drawBlueprintLine(doc, '3. Breakdown Label Lines', 'Font: Inter | Size: 14px (0.88rem) | Weight: 500 (Medium) | Color: Supporting Slate (#64748B) | Row vertical gaps: 12px.');
drawBlueprintLine(doc, '4. Struck-off Packaging/Shipping Fees', 'Font: Inter | Size: 13px (0.85rem) | Color: Slate Light (#94A3B8) | Style: line-through. Followed immediately by FREE badge: Helvetica-Bold 14px green (#16A34A).');
drawBlueprintLine(doc, '5. Total Invoice Amount Header', 'Font: Outfit | Size: 18px (1.15rem) | Weight: 800 (Extra Bold) | Color: Slate Black (#0F172A) | Padding-top: 16px (separated by dashed grid lines).');

// ----------------------------------------------------
// PAGE 6: AUTHMODAL & FEMALE SHOPPER ANIMATION
// ----------------------------------------------------
doc.addPage();
applyHeaderFooter(doc, '5. AuthModal & Lady Walker Specs');
doc.y = 70;

doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('5.1 AuthModal Multi-Step Verification Cards');
doc.rect(50, 88, CONTENT_W, 1).fill(C_BORDER);

doc.fillColor(C_MUTED)
   .font('Helvetica')
   .fontSize(9.5)
   .text(
     'The authentication flow uses a modal wizard overlay. It triggers verification fields ' +
     'asking for mobile number, email, and dynamic OTP. When checking, a custom lady walking vector is displayed.',
     50,
     100,
     { width: CONTENT_W, lineGap: 3.5 }
   );

// Step 4 Animation Specs
doc.y += 10;
const animTitleY = doc.y;
doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('5.2 Technical Coordinates for Female Shopper SVG');
doc.rect(50, animTitleY + 18, CONTENT_W, 1).fill(C_BORDER);

// Coordinate Specs
textY = animTitleY + 30;
drawBlueprintLine(doc, '1. Beanie Hat (Mustard)', 'Path: M 31 13.5 C 31 9.5, 37.5 9, 38.5 13... | Color: Yellow Beanie (#C29948). Hat pom-pom is #EBD5B0 (radius: 1.5) sitting at coordinate (39, 9.5).');
drawBlueprintLine(doc, '2. Hair Bun Ponytail', 'Group origin: 32px 16px | Animation: hair-swing 1.2s ease-in-out infinite. Path: M 32 16 C 30 17, 27 18... | Color: Brown (#5C3D2E). Sweeps behind head.');
drawBlueprintLine(doc, '3. Cozy Terracotta Sweater', 'Torso path: M 33 19 C 35.5 19, 38.5 22... | Color: Knitted Terracotta Red (#A75D5D). Detailed with white speckle dots at (32, 27) and (36, 31).');
drawBlueprintLine(doc, '4. Charcoal Skirt & Mustard Sneakers', 'Skirt path: M 30 45 L 39 45... | Color: Dark Brown (#473C35). Sneaker bodies are #C29948 with absolute white rubber toes and white bottom soles.');
drawBlueprintLine(doc, '5. Groceries Content inside Cart Basket', 'Loaded with pink gift bag (#EC4899), yellow sack bag (#FACC15) with leaf decal, red bag (#EF4444) with white seeds, leafy greens, striped green watermelon, and a yellow capped bottle.');
drawBlueprintLine(doc, '6. Progress Bar Charging Track', 'Track width: 260px | Height: 4px | Background: Light Gray (#F1F5F9). Active Pulse Bar: Charged by Electric Blue gradient (#0066FF to #60A5FA).');

// ----------------------------------------------------
// PAGE 7: 3D CREDIT CARD SIMULATOR & UPI REDIRECTS
// ----------------------------------------------------
doc.addPage();
applyHeaderFooter(doc, '6. 3D Credit Card & UPI Payments');
doc.y = 70;

doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('6.1 Live 3D Virtual Credit Card Simulator');
doc.rect(50, 88, CONTENT_W, 1).fill(C_BORDER);

// Card Mockup diagram
doc.rect(50, 105, 220, 130).fill(C_SLATE_BLACK);
doc.rect(50, 105, 220, 130).strokeColor(C_BORDER).lineWidth(1).stroke();
// Gold chip
doc.rect(65, 125, 28, 20).fill('#eab308');
// Visa label
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(11).text('VISA', 220, 125);
// Card numbers
doc.fillColor('#ffffff').font('Courier').fontSize(12).text('4532  8190  0024  7751', 65, 175);
// Card holder
doc.fillColor('#94a3b8').font('Helvetica').fontSize(6.5).text('CARD HOLDER', 65, 205);
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(8.5).text('SOPHIA LOREN', 65, 215);

// Expiry
doc.fillColor('#94a3b8').font('Helvetica').fontSize(6.5).text('EXPIRES', 170, 205);
doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(8.5).text('08/29', 170, 215);

// Details description
textY = 110;
doc.x = 295;
drawBlueprintLine(doc, '1. 3D Flip Card Panel', 'Dimensions: Width 320px | Height 190px | Corner Radius: 16px. Background: Slate Metallic Gradient (#1E293B to #0F172A). Rotates 180 degrees on Y-axis for CVV.');
drawBlueprintLine(doc, '2. Expiry & Card Holder Print', 'Labels use Font: Inter 10px slate-gray (#94A3B8) in capital casing. Real-time values are styled in Helvetica-Bold 13px solid white (#FFFFFF).');
drawBlueprintLine(doc, '3. Golden Smart-Chip Badge', 'Vector: Width 36px | Height 26px golden rounded capsule | Corner Radius: 4px | Background: Solid gold orange (#EAB308) with inner grid lines.');

doc.y = 260;
doc.x = 50;
doc.fillColor(C_SLATE_BLACK)
   .font('Helvetica-Bold')
   .fontSize(14)
   .text('6.2 UPI Payments & Expiration Timer QR Screen');
doc.rect(50, doc.y + 6, CONTENT_W, 1).fill(C_BORDER);

textY = doc.y + 18;
drawBlueprintLine(doc, '1. QR Payment Page Grid', 'Dimensions: Absolute Width 200px x Height 200px. Centered Canvas is bordered by 4px solid sky-gray (#F1F5F9). Border radius: 12px.');
drawBlueprintLine(doc, '2. Expiration Countdown Block', 'Font: Inter | Size: 13px (0.85rem) | Weight: 700 (Bold) | Color: Red (#EF4444) | Background callout: Soft Red (#FEF2F2) | Horizontal padding: 12px.');
drawBlueprintLine(doc, '3. UPI Official Brand Badges', 'Official PhonePe, GPay, BHIM vector logo pills are sized to exactly 28px in height. Implements custom error fallbacks back to styled labels if assets fail to load.');

// Finalize Document
doc.end();
writeStream.on('finish', () => {
  console.log('Success! Publication-grade PDF specification created at ./ui_ux_documentation.pdf');
});
