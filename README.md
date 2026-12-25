# South Park Studios Nuvio Plugin

[![AI:X](https://0rwx.com/static/AI-X-dark.svg)](https://0rwx.com/)

A Nuvio provider plugin for fetching South Park episode streams directly from the official South Park Brazil website (`southparkstudios.com.br`).

## Features

- Resolves episode streams for South Park seasons and episodes.
- Supports official `pt-BR` content.
- Delivers streams in HLS format (`.m3u8`).

## How to Install in Nuvio

1. Host this repository on GitHub (or any HTTP/HTTPS server).
2. Copy the **Raw** link of `manifest.json`.
3. Open **Nuvio**, go to **Settings > Plugins / Fontes**.
4. Add the repository using your raw `manifest.json` URL.

## Repository Structure

- `manifest.json`: Nuvio plugin manifest containing metadata and provider information.
- `providers/southpark.js`: QuickJS-compatible provider script responsible for resolving episode URLs and extracting stream playlists.

## Disclaimer & Acknowledgments

This software is provided strictly for **educational and research purposes**.

- The author and maintainers do not host, store, or distribute any video files, media content, or copyrighted materials.
- All streams resolved by this plugin are fetched dynamically from publicly available official endpoints.
- The author assumes no responsibility or liability for how users choose to use this plugin, nor for any copyright violations or third-party rights infringements resulting from its use.
- End users are solely responsible for compliance with local laws, regulations, and relevant terms of service.
