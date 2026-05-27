# Shopper UI/UX Master Design System Specification

This document serves as the master design system and technical layout specification for the **Shopper** e-commerce frontend. It details the typography scales, spacing grids, colors, and visual layouts for **every specific card, component, and interactive state** in the UI. 

Since the source code is confidential, this guide is completely self-contained with absolute pixel values, weights, margins, and icons so your team can reproduce the exact visual look, feel, and motion animations.

---

## 1. Global Layout Grid & Page Foundation

To ensure perfect horizontal alignment across all screens, the application rests on a rigid horizontal container layout:
*   **Maximum Desktop Width**: `1400px` (Centering margins: `margin: 0 auto`).
*   **Outer Page Gutters (Padding)**: `1.5rem` (`24px`) left and right on all primary grid content.
*   **Base Background Theme**: Benjamin Moore "White Dove" off-white (`#FAF9F6`) which provides a warm, high-end premium visual texture under high-contrast white content cards.

---

## 2. Core Spacing Tokens & Sizing Guide

To maintain vertical rhythm, ensure visual consistency, and preserve positive breathing room, all cards use a strict **8px grid modular scale** for margins and paddings:

| Token Name | Rem Value | Absolute Pixel Value | Typical Application inside Cards |
| :--- | :--- | :--- | :--- |
| **xxs** | `0.25rem` | `4px` | Rating badge paddings, tag gaps, micro-icon offsets. |
| **xs** | `0.50rem` | `8px` | Small label margins, button horizontal icon gaps, category text top margins. |
| **sm** | `0.75rem` | `12px` | Internal spacing between form fields, subcategory tags, smaller card paddings. |
| **md** | `1.00rem` | `16px` | Standard grid card spacing, header link gutters, default vertical rows. |
| **lg** | `1.50rem` | `24px` | Gutters between layout blocks, primary padding inside product/checkout cards. |
| **xl** | `2.00rem` | `32px` | Headings padding offsets, empty state margins, virtual card simulator panels. |
| **xxl** | `3.00rem` | `48px` | Modal overlay top offsets, large hero banners bottom margins. |

---

## 3. Master Interactive Color Palette

Our interface uses color-theory-tailored shades to represent different functional actions, visual groups, and states:

| Color Identity Name | Hexadecimal Code | Interactive Purpose & Where Used |
| :--- | :--- | :--- |
| **Primary Electric Blue** | `#0066ff` | Header logo, focus outlines, active checkboxes, primary selection states. |
| **Primary Blue Hover** | `#0052cc` | Darker active hover transition state for all primary blue buttons. |
| **Royal Blue Action** | `#0055ff` | Background for the "Buy Now" button across all product grids. |
| **Cobalt Gradient Start** | `#2563eb` | Linear gradient start for the "Go to Cart" button. |
| **Cobalt Gradient End** | `#1d4ed8` | Linear gradient end for the "Go to Cart" button. |
| **Slate Dark (Charcoal)** | `#1e293b` | Default payment form headers, inactive checkboxes, dark mode buttons. |
| **Slate Deep Black** | `#0f172a` | Core typography text headers, card section titles, active hovers. |
| **Light Slate Gray** | `#f8fafc` | Input backgrounds, profile dropdown hover highlights. |
| **Border Slate** | `#e2e8f0` | Dividing lines between sidebar sections, card borders, form input borders. |
| **Text Muted Slate** | `#64748b` | Sub-descriptors, struck-through original pricing tags, helper captions. |
| **Success Emerald Green** | `#16a34a` | Green "OTP Sent!" validation block, FREE promotions, order success splash. |
| **Success Light Green** | `#eff6ff` | Background for discount percentage badges and ratings background. |
| **Orange Accent / Gold** | `#ff9f00` | Stars in ratings, Shopper EMI promotional tags, exchange offer coins. |

---

## 4. Card-by-Card Visual and Layout Specifications

### Card 1: Standard Product Card
*   **Used In**: Main product catalog, launches carousel scroll, and cross-sell recommendation rows.
*   **Container Specifications**:
    *   **Padding**: `1.5rem` (`24px`) on all four sides.
    *   **Borders**: `1px solid #e2e8f0`, Corner Radius: `16px` (`1rem`).
    *   **Backgrounds**: Curated soft category-specific pastel gradients:
        *   *Mobiles*: Sunset Orange-Rose Pastel (`linear-gradient(135deg, #ffedd5, #fee2e2)`)
        *   *Electronics*: Sapphire Sparkle (`linear-gradient(135deg, #e0f2fe, #ede9fe)`)
        *   *Appliances*: Eco Sage Green (`linear-gradient(135deg, #dcfce7, #f0fdf4)`)
        *   *Fashion*: Sunset Pink Pastel (`linear-gradient(135deg, #fce7f3, #fae8ff)`)
        *   *Home*: Earthy Amber Glow (`linear-gradient(135deg, #fef3c7, #fffbeb)`)
        *   *Furniture*: Playful Soft Cyan (`linear-gradient(135deg, #cffafe, #e0f2fe)`)
*   **Typography Hierarchy**:
    *   **Product Title**: Size `17px` (`1.05rem`), Font Weight `800` (Inter), Color: `#0f172a`, Margin: `0 0 8px 0`.
    *   **Specs/Features Line**: Size `13px` (`0.85rem`), Font Weight `400` (Inter), Color: `#64748b`, Line Height `1.4` (Clamped strictly to 2 lines, Max-Height: `36px`), Margin: `0 0 12px 0`.
    *   **Special Discounted Price**: Size `20px` (`1.25rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin: `0`.
    *   **Original Struck-off Price**: Size `13px` (`0.85rem`), Font Weight `400` (Inter), Color: `#64748b`, Style: `line-through`, Margin: `0 8px`.
    *   **Discount Badge**: Size `12px` (`0.75rem`), Font Weight `700` (Inter), Color: `#16a34a`, Margin: `0`.
    *   **Ratings Star Pill**: Size `11px` (`0.7rem`), Font Weight `700` (Inter), Color: `#ff9f00`, Background: `#fffbeb`, Padding: `2px 6px`, Border Radius: `4px`.
*   **Action Button Group**:
    *   **Left Button ("Add to Cart" / "Go to Cart")**:
        *   **Dimensions**: Width `calc(50% - 6px)`, Height `40px` (`2.5rem`), Corner Radius: `8px`.
        *   **Typography**: Size `13px` (`0.85rem`), Font Weight `800` (Inter), Color: `#ffffff`.
        *   **Background**: Electric Blue (`#0066ff`). On active transition to "Go to Cart", switches to a Cobalt gradient (`linear-gradient(135deg, #2563eb, #1d4ed8)`).
    *   **Right Button ("Buy Now")**:
        *   **Dimensions**: Width `calc(50% - 6px)`, Height `40px` (`2.5rem`), Corner Radius: `8px`.
        *   **Typography**: Size `13px` (`0.85rem`), Font Weight `800` (Inter), Color: `#ffffff`.
        *   **Background**: Royal Blue (`#0055ff`).
*   **Icon Specifications**:
    *   **Shopping Cart Icon (Add to Cart)**: Vector stroke. Size `15px`, Line Weight `2.2`, Margin Right `6px`, Color: `#ffffff`.
    *   **Checkmark Icon (Added State)**: Size `14px`, Line Weight `2.5`, Color: `#ffffff`.

---

### Card 2: Header Component & Navigation Bar
*   **Used In**: Sticky global layout header at the very top of all screens.
*   **Container Specifications**:
    *   **Padding**: `1rem 1.5rem` (`16px` top/bottom, `24px` left/right).
    *   **Borders**: Bottom border `1px solid #e2e8f0`.
    *   **Background**: Solid Premium White (`#ffffff`), Shadow: `0 2px 10px rgba(0,0,0,0.02)`.
*   **Typography Hierarchy**:
    *   **Brand Logo ("Shopper")**: Size `28px` (`1.75rem`), Font Weight `800` (Outfit), Color: Electric Blue (`#0066ff`), Letter Spacing `-0.5px`.
    *   **Search Input Field Placeholder**: Size `14px` (`0.88rem`), Font Weight `400` (Inter), Color: `#94a3b8`.
    *   **Login Button (Logged-Out)**: Size `14px` (`0.88rem`), Font Weight `800` (Inter), Color: `#ffffff`, Background: Electric Blue (`#0066ff`), Padding: `0.5rem 1.5rem` (`8px` top/bottom, `24px` left/right), Border Radius: `8px`.
    *   **User Name Profile Trigger (Logged-In)**: Size `14px` (`0.88rem`), Font Weight `700` (Inter), Color: `#0f172a`.
*   **Icon Specifications**:
    *   **Search Glass Icon**: Size `18px`, Line Weight `2.0`, Color: `#64748b`, Margin Left: `12px`.
    *   **Heart Wishlist Icon**: Size `22px`, Line Weight `2.0`, Color: `#0f172a` (Always outline with no fill).
    *   **Cart Basket Icon**: Size `22px`, Line Weight `2.0`, Color: `#0f172a`.
    *   **Cart Badge Indicator**: Size `9px`, Font Weight `800` (Inter), Background: Red (`#ef4444`), Padding: `2px 5px` (Circular capsule), Color: `#ffffff`.

---

### Card 3: Category Icons Row
*   **Used In**: Horizontal slider strip below the header.
*   **Container Specifications**:
    *   **Width**: Centered at `1400px` within `.category-bar-wrapper`.
    *   **Padding**: `0.85rem 1.5rem` (`14px` top/bottom, `24px` left/right).
    *   **Borders**: `1px solid #e2e8f0`, Corner Radius: `16px`, Background: `#ffffff`, Shadow: `0 10px 30px rgba(0,0,0,0.03)`.
*   **Typography Hierarchy**:
    *   **Category Label**: Size `13px` (`0.85rem`), Font Weight `700` (Outfit), Color: Slate Deep Black (`#0f172a`), Margin Top: `8px`, Text-Align: `center`.
*   **Icon Specifications**:
    *   **Category Capsule Wrapper**: Size `52px` circular diameter. Background: Custom light pastels. Padding: `12px` (`0.75rem`).
    *   **Category SVG Icon**: Size `24px`, Line Weight `2.0`, Color: Slate Dark (`#1e293b`).
    *   **Interaction Mechanics**: On hover, scales the circular capsule by `1.12x` dynamically and triggers a glowing shadow of `rgba(0, 102, 255, 0.15)`.

---

### Card 4: "Shopper EMI" PAN Bureau Checker Card
*   **Used In**: Prominently displayed beneath the catalog launches section.
*   **Container Specifications**:
    *   **Padding**: `2rem 2.5rem` (`32px` top/bottom, `40px` left/right).
    *   **Borders**: `1px solid #bae6fd`, Corner Radius: `24px` (`1.5rem`).
    *   **Background**: Light Sky Blue Gradient (`linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)`).
*   **Typography Hierarchy**:
    *   **"Shopper EMI" Badge**: Size `12px` (`0.75rem`), Font Weight `800` (Inter), Color: `#ffffff`, Background: `#16a34a`, Padding: `4px 10px`, Border Radius: `999px` (capsule).
    *   **Main Banner Heading**: Size `25px` (`1.6rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin: `0 0 8px 0`.
    *   **Sub-caption Slogan**: Size `13px` (`0.85rem`), Font Weight `500` (Inter), Color: `#64748b`, Margin: `0 0 24px 0`.
    *   **Approved Limit Text (Success State)**: Size `15px` (`0.95rem`), Font Weight `700` (Inter), Color: `#16a34a`, Background: `#f0fdf4`, Border: `1px solid #bbf7d0`, Padding: `10px 16px`, Border Radius: `8px`, Margin Top: `12px`.
*   **Checker Form Layout**:
    *   **Input Box**: Height `44px` (`2.75rem`), Width `260px`, Border: `1.5px solid #cbd5e1`, Corner Radius: `8px`, Padding: `12px 16px`, Font: `14px` (Inter).
    *   **"Check Limit" Button**: Height `44px` (`2.75rem`), Background: `#1e293b`, Hover Background: `#0f172a`, Typography: `14px` (`0.88rem`), Font Weight `800` (Inter), Color: `#ffffff`, Padding: `0 24px`, Border Radius: `8px`, Margin Left: `8px`.
*   **Icon Specifications**:
    *   **Shield-Lock Verification Icon**: Size `18px`, Line Weight `2.0`, Color: `#16a34a`, Margin Right: `8px`.

---

### Card 5: Product EMI Offer Cards (Individual Mini Cards)
*   **Used In**: Set of 4 side-by-side promotional product cards under the Shopper EMI banner.
*   **Container Specifications**:
    *   **Padding**: `1.25rem` (`20px`) on all sides.
    *   **Borders**: `1px solid #e2e8f0`, Corner Radius: `16px`.
    *   **Background**: Solid White (`#ffffff`), Shadow: `0 4px 20px rgba(0,0,0,0.02)`.
*   **Typography Hierarchy**:
    *   **Product Name Heading**: Size `15px` (`0.95rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin: `0 0 4px 0`.
    *   **EMI Monthly Pricing Tag**: Size `14px` (`0.88rem`), Font Weight `700` (Inter), Color: Electric Blue (`#0066ff`), Margin: `0 0 8px 0`.
    *   **Gold Exchange Coin Label**: Size `11px` (`0.7rem`), Font Weight `700` (Inter), Color: `#b45309`, Background: `#fef3c7`, Padding: `3px 8px`, Border Radius: `6px`, Display: `inline-block`, Margin Top: `6px`.
*   **Icon Specifications**:
    *   **Gold Exchange Coin Logo**: Size `12px`, Color: `#d97706`, Margin Right: `4px`.

---

### Card 6: Sticky Order Summary Sidebar Card ("Items in Order")
*   **Used In**: Sticky right-hand checkout sidebar, visible through all shipping and payment steps.
*   **Container Specifications**:
    *   **Padding**: `1.5rem` (`24px`) on all sides.
    *   **Borders**: `1px solid #e2e8f0`, Corner Radius: `16px`.
    *   **Background**: Solid White (`#ffffff`), Shadow: `0 10px 30px rgba(0,0,0,0.03)`.
*   **Typography Hierarchy**:
    *   **Section Header ("Items in Order")**: Size `17px` (`1.05rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin: `0 0 16px 0`, Border Bottom: `1px solid #f1f5f9` (padding bottom: `12px`).
    *   **Row Product Title**: Size `13px` (`0.85rem`), Font Weight `700` (Inter), Color: `#0f172a`, Max-Width: `160px` (clamped with ellipsis).
    *   **Row Quantity Indicator**: Size `12px` (`0.75rem`), Font Weight `500` (Inter), Color: `#64748b`.
    *   **Row Cost Summary**: Size `14px` (`0.88rem`), Font Weight `800` (Outfit), Color: `#0f172a`.
*   **Icon Specifications**:
    *   **Package Box Indicator Icon**: Size `16px`, Line Weight `1.8`, Color: `#64748b`, Margin Right: `8px`.

---

### Card 7: Sticky Price Details Breakdown Card
*   **Used In**: Positioned directly underneath the Items in Order sidebar card.
*   **Container Specifications**:
    *   **Padding**: `1.5rem` (`24px`) on all sides.
    *   **Borders**: `1px solid #e2e8f0`, Corner Radius: `16px`.
    *   **Background**: Solid White (`#ffffff`), Shadow: `0 10px 30px rgba(0,0,0,0.03)`.
*   **Typography Hierarchy**:
    *   **Sidebar Heading ("Price Details")**: Size `17px` (`1.05rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin: `0 0 16px 0`.
    *   **Breakdown Labels**: Size `14px` (`0.88rem`), Font Weight `500` (Inter), Color: `#64748b`.
    *   **Dynamic Struck-off Charges**: Size `13px` (`0.85rem`), Font Weight `400` (Inter), Color: `#94a3b8`, Style: `line-through`, Margin Right: `6px`.
    *   **Green FREE Indicator Tag**: Size `14px` (`0.88rem`), Font Weight `700` (Inter), Color: `#16a34a`.
    *   **Total Amount Invoice Header**: Size `18px` (`1.15rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin Top: `12px` (Border Top: `1px dashed #e2e8f0`, padding top: `16px`).
*   **Icon Specifications**:
    *   **Apply Coupon Label Icon**: Size `15px`, Line Weight `2.0`, Color: Electric Blue (`#0066ff`), Margin Right: `8px`.

---

### Card 8: AuthModal - Login & Registration Verification Cards
*   **Used In**: Multi-step overlay wizard launched upon clicking the Header Login button.
*   **Container Specifications**:
    *   **Modal Dimensions**: Max-Width `420px`, Height: `auto`, Corner Radius: `24px` (`1.5rem`).
    *   **Padding**: `2.5rem 2rem` (`40px` top/bottom, `32px` left/right).
    *   **Background**: Solid White (`#ffffff`), Overlay Blur: `backdrop-filter: blur(8px)`.
*   **Typography Hierarchy**:
    *   **Modal Form Title**: Size `22px` (`1.4rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin: `0 0 8px 0`.
    *   **Form Sub-description**: Size `13px` (`0.85rem`), Font Weight `500` (Inter), Color: `#64748b`, Margin: `0 0 24px 0`, Line Height: `1.4`.
    *   **Input Field Labels**: Size `12px` (`0.75rem`), Font Weight `700` (Inter), Color: `#1e293b`, Margin Bottom: `6px`.
    *   **Green "OTP Sent!" Action Text**: Size `14px` (`0.88rem`), Font Weight `800` (Inter), Color: `#ffffff`, Background: `#16a34a`, Padding: `12px`, Border Radius: `8px`, Text-Align: `center`.
    *   **Red Register Link ("New User? Register")**: Size `13px` (`0.85rem`), Font Weight `700` (Inter), Color: `#ef4444`, Text-Align: `center`, Margin Top: `16px`, Display: `block`.
*   **Icon Specifications**:
    *   **Shield Checkmark (Step 4 Success Screen)**: Size `32px`, Line Weight `2.2`, Color: `#10b981`. Capsule Wrapper: Size `64px` circular diameter, Background: `#ecfdf5`.

---

### Card 9: Live 3D Virtual Credit Card Simulator Panel
*   **Used In**: Credit Card payment panel inside checkout steps.
*   **Container Specifications**:
    *   **Dimensions**: Width `320px`, Height `190px`, Corner Radius: `16px`.
    *   **Padding**: `1.5rem` (`24px`) on all sides.
    *   **Background**: High-contrast Slate Metallic Gradient (`linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`), Shadow: `0 15px 35px rgba(15,23,42,0.2)`.
    *   **3D Flip Effect**: CVV Focus triggers `transform: perspective(1000px) rotateY(180deg)` with a `0.6s` bezier curve.
*   **Typography Hierarchy**:
    *   **Card Number Print**: Size `18px` (`1.15rem`), Font Weight `700` (Courier / Monospace), Color: `#ffffff`, Letter Spacing `2px`, Margin Top: `24px`.
    *   **Cardholder Name Label**: Size `10px` (`0.6rem`), Font Weight `500` (Inter), Color: `#94a3b8`, Text-Transform: `uppercase`.
    *   **Cardholder Name Print**: Size `13px` (`0.85rem`), Font Weight `700` (Inter), Color: `#ffffff`, Margin Top: `4px`.
    *   **Expiry Value Print**: Size `13px` (`0.85rem`), Font Weight `700` (Inter), Color: `#ffffff`.
*   **Icon Specifications**:
    *   **Golden Smart-Chip Icon**: Size `36px` x `26px` golden capsule, Corner Radius: `4px`, Background: `#eab308`.
    *   **Visa/Mastercard Indicator Badge**: Size `48px` x `24px` vector, Positioned at the bottom right.

---

### Card 10: UPI QR Payment Gateway Redirect Screen
*   **Used In**: Checkout Step 3 when UPI selector is clicked.
*   **Container Specifications**:
    *   **Padding**: `2rem` (`32px`) on all sides.
    *   **Borders**: `1px solid #e2e8f0`, Corner Radius: `16px`.
    *   **Background**: Solid White (`#ffffff`).
*   **Typography Hierarchy**:
    *   **Gateway Heading ("Pay with UPI QR")**: Size `20px` (`1.25rem`), Font Weight `800` (Outfit), Color: `#0f172a`, Margin: `0 0 8px 0`.
    *   **Timer Countdown Alert**: Size `13px` (`0.85rem`), Font Weight `700` (Inter), Color: `#ef4444`, Background: `#fef2f2`, Padding: `8px 12px`, Border Radius: `8px`, Margin: `12px 0`.
*   **UPI Brand Pills & Badges**:
    *   **PhonePe Pill**: Size `28px` vector, background color: `#5f259f`.
    *   **GPay Pill**: Size `28px` vector, background color: `#ffffff` (with border).
    *   **BHIM Pill**: Size `28px` vector, background color: `#0a539e`.
*   **Icon Specifications**:
    *   **Ticking Clock Icon (Timer)**: Size `16px`, Line Weight `2.0`, Color: `#ef4444`, Margin Right: `6px`.
    *   **Dynamic QR Code Canvas**: Dimensions: `200px` x `200px` centered canvas, Border: `4px solid #f1f5f9`, Margin: `20px auto`.

---

## 5. Summary Checklist of Typography & Icons by Card

| Card Name | Heading Typography | Subheading / Label Typography | Core Icon Utilized | Icon Color & Size |
| :--- | :--- | :--- | :--- | :--- |
| **Product Card** | Outfit `20px` (Price) | Inter `17px` (Title) | `ShoppingBag` | `#ffffff` / `15px` |
| **Header** | Outfit `28px` (Logo) | Inter `14px` (Inputs) | `Search` / `Heart` | `#64748b` / `22px` |
| **Category Icons** | Outfit `13px` (Label) | N/A | `Laptop` / `Smartphone` | `#1e293b` / `24px` |
| **EMI Checker** | Outfit `25px` (Title) | Inter `13px` (Slogan) | `ShieldAlert` | `#16a34a` / `18px` |
| **EMI Mini Cards** | Outfit `15px` (Name) | Inter `14px` (Price) | `Coins` | `#d97706` / `12px` |
| **Order Summary** | Outfit `17px` (Header) | Inter `13px` (Row) | `Box` | `#64748b` / `16px` |
| **Price Details** | Outfit `18px` (Total) | Inter `14px` (Rows) | `Tag` | `#0066ff` / `15px` |
| **AuthModal** | Outfit `22px` (Title) | Inter `13px` (Helper) | `CheckCircle` | `#10b981` / `32px` |
| **3D Credit Card** | Monospace `18px` (Number) | Inter `13px` (Holder) | `CreditCard` | `#ffffff` / `36px` |
| **UPI QR Redirect** | Outfit `20px` (Title) | Inter `13px` (Timer) | `Clock` | `#ef4444` / `16px` |

---

## 6. Proportional Jointed Human Shopper Walk Cycle (Technical Specs)

This vector component represents a beautifully stylized modern shopper facing right, moving smoothly across the screen during the `loading-cart` step:

```
           (O)  <- Head Circle (Radius: 4.5, Center: 34.5, 13.5)
            |   <- Neck (Stroke Width: 2.2, Length: 4px)
          [###] <- Torso Jacket (Filled with Torso-Gradient, Height: 27px)
          /   \ <- Jointed Arms (Near Arm to handle, Far Arm swinging pink bag)
         /     \
        |       | <- Jointed Legs (Far Leg and Near Leg swinging opposite phases)
       [=]     [=] <- Custom Sneakers (White Sneaker far, Light Blue near)
```

### Visual Parameters & Coordinates:
1.  **Head (Ponytail Hair Silhouette Overlay)**: Path: `M 30 14 C 30 9, 38 9, 38 13 C 38 17, 36 18, 35 20 C 34 18, 33 17, 33 15 Z`, Color: Slate Deep Black (`#0f172a`). Center Circle: `cx="34.5" cy="13.5" r="4.5"`.
2.  **Neck**: Path: `M 33 17 L 33 21 M 36 17 L 36 21`, Line Weight: `2.2`, Color: Charcoal (`#1e293b`).
3.  **Torso Jacket**: Path: `M 33 21 C 36 21, 39 25, 38 32 C 37 38, 40 43, 39 48 L 31 48 C 29 44, 28 38, 29 32 C 30 26, 31 22, 33 21 Z`. Fill: Royal-to-Navy gradient (`#0066ff` to `#1e3a8a`), Outline: `#1e293b` (`1.5px` weight).
4.  **Far Arm (Left)**: Group origin: `32.5px 24px`, Swing speed: `1.2s ease-in-out infinite` (`@keyframes arm-swing-left`). Arm Path: `M 32.5 24 L 26 34 L 30 43` (`2.8px` weight). Hanging Bag String: `M 28 43 C 28 41, 32 41, 32 43`, Bag Rectangle: `x="25" y="45" width="10" height="12"` filled with Pink Gradient (`#ec4899` to `#db2777`).
5.  **Near Arm (Right - Pushing Cart)**: Group origin: `35.5px 24px`, Flex speed: `1.2s ease-in-out infinite` (`@keyframes arm-push-right`). Arm Path: `M 35.5 24 L 43 32 L 48 41` (`3.2px` weight), Hand circle: `cx="48" cy="41" r="2.2"`, Color: Solid White with Charcoal border.
6.  **Far Leg (Left)**: Group origin: `32px 48px`, Swing: `1.2s ease-in-out infinite` (`@keyframes leg-swing-left`). Path: `M 32 48 L 27 63 L 22 76` (`3.5px` weight, color: `#475569`). White Sneaker Path: `M 22 76 L 17 77 C 17 77, 18 80, 20 80 L 25 79 Z`.
7.  **Near Leg (Right)**: Group origin: `37px 48px`, Swing: `1.2s ease-in-out` opposite phase (`@keyframes leg-swing-right`). Path: `M 37 48 L 42 63 L 44 76` (`4px` weight, color: `#1e293b`). Accent Blue Sneaker Path: `M 44 76 L 49 77 C 49 77, 48 80, 46 80 L 41 79 Z`.
