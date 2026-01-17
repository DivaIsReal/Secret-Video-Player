# Secret Video Player

A secure desktop application for encrypting and storing private videos with password protection.

## Features

- Password-protected access with AES encryption
- Upload and encrypt video files
- Secure video storage with customizable directory
- In-app video player with standard controls
- Encrypted file format (.enc) for maximum privacy
- Cross-platform support (Windows, macOS, Linux)

## Tech Stack

- Electron
- JavaScript (Vanilla)
- CryptoJS for encryption
- HTML5 Video Player

## Installation

1. Clone this repository
```bash
git clone <repository-url>
cd "Secret Video Player"
```

2. Install dependencies
```bash
npm install
```

3. Run the application
```bash
npm start
```

## Building Executable

To build a production executable:

```bash
npm run build
```

The built application will be in the `dist/` folder.

## Usage

1. Launch the application
2. Set a master password on first launch
3. Upload videos using the "Tambah Video" button
4. Choose storage location via "Storage" button (optional)
5. Click on any video in the inventory to play
6. Use "Lock" button to secure the application

## Storage

Videos are encrypted and stored as .enc files. Default location:
- Windows: `C:\Users\[Username]\AppData\Roaming\secret-video-player\encrypted_videos\`
- macOS: `~/Library/Application Support/secret-video-player/encrypted_videos/`
- Linux: `~/.config/secret-video-player/encrypted_videos/`

You can change the storage location via the "Storage" button in the app.

## Security

- All videos are encrypted using AES-256 encryption
- Password is hashed using SHA-256
- No plain text video data is stored
- Files are encrypted before saving to disk

## License

MIT

## Author

Built with Electron
