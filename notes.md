VDF
===
[Official Documentation](https://developer.valvesoftware.com/wiki/VDF)

Library Folders
---------------

* `\Steam\config\libraryfolders.vdf`
* Comes with app IDs and install sizes.
* Is a way to get all installed app IDs.

ACF
===

* Contains cached app meta data for installed apps.
* Can be found in the library roots, one per installed app.
* `appmanifest_<id>.acf`
* Includes the installation directory: `installdir`
* Includes if it is a soundtrack: `UserConfig > highqualityaudio`
* Have the same format as `.vdf`-files.

Steam Browser Protocol
======================
[Official Documentation](https://developer.valvesoftware.com/wiki/Steam_browser_protocol)

Install
-------

* `steam://install/<id>`
* Can be used to install missing soundtracks.

Validate
--------

* `steam://validate/<id>`
* Can be used to validate installed soundtracks.

Web Api
=======
[Official Documentation](https://steamcommunity.com/dev)

GetOwnedGames
------
* [Documentation](https://developer.valvesoftware.com/wiki/Steam_Web_API#GetOwnedGames_(v0001))
* Loads owned games, should work when using an API key associated with your account.
* 