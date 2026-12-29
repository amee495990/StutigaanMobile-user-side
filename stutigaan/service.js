const { default: TrackPlayer } = require("react-native-track-player");

module.exports = async function () {
  // This service needs to be registered for the module to work
  // but it will be used later in the "Receiving Events" section

  TrackPlayer.addEventListener('remote-play', () => TrackPlayer.play());

  TrackPlayer.addEventListener('remote-pause', () => TrackPlayer.pause());

  TrackPlayer.addEventListener('remote-stop', () => TrackPlayer.destroy());
  TrackPlayer.addEventListener('remote-skipToNext', async () =>
  {
    let cur = await TrackPlayer.getCurrentTrack();
    let tot = (await TrackPlayer.getQueue()).length;
    if(cur != tot){

      await TrackPlayer.skipToNext();
      await TrackPlayer.play();

    }

  
  });


};
