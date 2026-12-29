import TrackPlayer from 'react-native-track-player';
import {getApi} from '../ApiHelper';
import {ToastAndroid} from 'react-native';

export const playSong = async ({title, value}) => {
  try {
    await TrackPlayer.reset();
    await TrackPlayer.add({
      id: value,
      url: `https://stutigan.s3.ap-south-1.amazonaws.com/songs/${title.replace(
        / /g,
        '+',
      )}/${value}.mp3`,
      title: title,
    });
    await TrackPlayer.play();
  } catch (error) {
    console.log('Error playing track:', error);
  }
};
export const pauseSong = async () => {
  try {
    await TrackPlayer.pause();
  } catch (error) {
    console.log('Error pausing track:', error);
  }
};

export const stopSong = async () => {
  try {
    await TrackPlayer.stop();
  } catch (error) {
    console.log('Error stopping track:', error);
  }
};

export const songStatus = async () => {
  try {
    const status = await TrackPlayer.getState();
    return status;
  } catch (error) {
    console.log('Error getting track status:', error);
  }
};
export const songExists = async (title, value) => {
  try {
    console.log(value, title.replace(/ /g, '+'));
    const url = `https://stutigan.s3.ap-south-1.amazonaws.com/songs/${title.replace(
      / /g,
      '+',
    )}/${value}.mp3`;
    const response = await getApi(url);
    return response.status === 200;
  } catch (error) {
    console.log('Error checking URL:', error);
    return false;
  }
};

export const songProgress = async () => {
  try {
    const progress = await TrackPlayer.getProgress();
    return progress;
  } catch (error) {
    console.log('Error getting track progress:', error);
  }
};

export const nextSong = async (title, value) => {
  try {
    const nextValue = parseInt(value) + 1;
    const exists = await songExists(title, nextValue);
    if (exists) {
      await TrackPlayer.reset();
      await TrackPlayer.add({
        id: nextValue,
        url: `https://stutigan.s3.ap-south-1.amazonaws.com/songs/${title.replace(
          / /g,
          '+',
        )}/${nextValue}.mp3`,
        title: title,
      });
      await TrackPlayer.play();
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.log('Error skipping to next track:', error);
    return false;
  }
};

export const previousSong = async (title, value) => {
  try {
    const previousValue = parseInt(value) - 1;
    const exists = await songExists(title, previousValue);

    if (exists) {
      await TrackPlayer.reset();
      await TrackPlayer.add({
        id: previousValue,
        url: `https://stutigan.s3.ap-south-1.amazonaws.com/songs/${title.replace(
          / /g,
          '+',
        )}/${previousValue}.mp3`,
        title: title,
      });
      await TrackPlayer.play();
      return true;
    } else {
      return false;
    }
  } catch (error) {
    console.log('Error skipping to previous track:', error);
    return false;
  }
};

export const fetchAvailableSongs = async (title, value) => {
  let newValue = value;
  if (await songExists(title, value)) {
    newValue += 1;
    return true;
  } else {
    return false;
  }
};

export const seekToPosition = async position => {
  try {
    await TrackPlayer.seekTo(position);
  } catch (error) {
    console.log('Error seeking to position:', error);
  }
};

export const resumeSong = async progress => {
  try {
    await TrackPlayer.seekTo(progress);
    await TrackPlayer.play();
  } catch (error) {
    console.log('Error resuming track:', error);
  }
};

export const playPodcast = async ({title, id, url}) => {
  try {
    await TrackPlayer.reset();
    await TrackPlayer.add({
      id: id,
      url: url,
      title: title,
    });
    await TrackPlayer.play();
  } catch (error) {
    console.log('Error playing track:', error);
  }
};
