import Fuse from 'fuse.js';

const find = ({text, data, setData, searchBy, resetState}) => {
  if (data) {
    if (text.replace(/\s/g, '')) {
      const copyData = [...data];
      const options = {
        threshold: 0.2,
        keys: [searchBy],
      };
      const fuse = new Fuse(copyData, options);
      const filteredResults = fuse.search(text);
      const filteredData = filteredResults.map(result => result.item);
      setData(filteredData);
    } else {
      if (resetState) {
        setData([]);
      } else {
        setData(data);
      }
    }
  }
};

export default find;
