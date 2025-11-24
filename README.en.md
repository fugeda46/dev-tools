# DevTools - Apple-Style Developer Toolbox

A comprehensive, offline-capable developer toolkit featuring a beautiful, Apple-inspired user interface. Built with Python Flask and modern Vanilla JavaScript, focusing on aesthetics, performance, and user experience.

[中文](README.md)


## ✨ Features

- **30+ Essential Tools**: Covering Formatters, Encoders, Generators, Converters, Text/Data utilities, and Network tools.
- **Apple-Style UI**: Implements Glassmorphism (blur effects), smooth spring animations, and refined typography matching macOS/iOS aesthetics.
- **Dark Mode Support**: Fully adaptive dark mode that respects system preferences and can be toggled manually.
- **Favorites System**: Pin your most frequently used tools for quick access (persisted locally).
- **Responsive Design**: Optimized for both desktop and mobile viewing.
- **Offline Capable**: All core logic runs locally or via included libraries.

## 🛠 Included Tools

### Formatters
- JSON Formatter
- HTML/CSS/JS Code Formatter
- SQL Formatter

### Encoders & Encryption
- Base64 Encoder/Decoder
- URL Encoder/Decoder
- JWT Decoder
- HTML Entity Encoder
- AES Encryption
- Hash Generator (MD5, SHA)

### Generators
- UUID/GUID Generator
- Cron Expression Generator
- Password Generator
- Lorem Ipsum Generator
- QR Code Generator
- CSS Gradient Generator
- Box Shadow Generator

### Converters
- Unix Timestamp Converter
- Color Converter (HEX/RGB/HSL)
- Case Converter (camelCase, snake_case, etc.)
- Base Converter (Binary, Octal, Hex)

### Text & Data
- Regex Tester
- Text Diff Tool
- Char/Word Counter
- Markdown Preview
- Math Calculator
- Text Sorter
- Data Deduplication

### Network & Other
- User-Agent Parser
- IP Address Lookup
- HTTP Status Codes

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- pip (Python Package Manager)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/dev-tools.git
   cd dev-tools
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**
   ```bash
   python app.py
   ```

4. **Access the toolkit**
   Open your browser and navigate to `http://127.0.0.1:5000`

## 📂 Project Structure

```
dev-tools/
├── app.py                 # Flask Application Entry Point
├── requirements.txt       # Python Dependencies
├── static/
│   ├── css/
│   │   ├── style.css      # Core Styles (Glassmorphism, Layout)
│   │   └── animations.css # Keyframe Animations
│   ├── js/
│   │   ├── main.js        # Global Logic (Theme, Favorites, Search)
│   │   └── tools.js       # Tool-specific Logic
│   └── icons/             # SVG Icons
└── templates/
    ├── base.html          # Base Layout
    ├── index.html         # Homepage (Category View)
    ├── category.html      # Category Tool List
    ├── favorites.html     # Favorites Page
    └── tools/             # Individual Tool Templates
```

## 🎨 Design Philosophy

This project aims to replicate the premium feel of Apple's design language:
- **Translucency**: Heavy use of `backdrop-filter: blur()` to create depth.
- **Motion**: Spring-based animations for natural interaction feel.
- **Typography**: Uses system fonts (`-apple-system`, `SF Pro`) for native readability.
- **Simplicity**: Clean interfaces with ample whitespace and focus on content.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
