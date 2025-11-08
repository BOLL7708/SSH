SteamSoundtrackHarmonizer
=========================

Structure
---------

1. License/Ownership/Update checker
2. Downloader/MetaData/File processor
3. Encoder/Injector/Output handler 

Plan
----
The parts that are under control are downloading and reading meta data, due to a pull request made to DepotDownloader.

Due to this, the first step will be to make an application that takes a single app ID and downloads it, processes it, outputs it.

For this to work, we need the following functionality:
1. Integration with DepotDownloader.
2. Capability to parse app data and depot manifests to build a metadata structure for a soundtrack.
3. Integration of FFMPEG and possibly other libraries to process and output the media files.