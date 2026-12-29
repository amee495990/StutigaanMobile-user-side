import {UAT_URL, PROD_URL, ENV} from '@env';
import Params from './Params';

const URLS = {UAT: {URL: UAT_URL}, PROD: {URL: PROD_URL}};
const API_URL = URLS[ENV].URL;
const Service = {
  addSong: API_URL + Params.ADD_SONG,
  getSongs: API_URL + Params.GET_SONGS,
  getBooks: API_URL + Params.GET_BOOKS,
  updateDetails: API_URL + Params.UPDATE_DETAILS,
  deleteSong: API_URL + Params.DELETE_SONG,
  getPodcasts: API_URL + Params.GET_PODCASTS,
};

export default Service;
