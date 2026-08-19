import jsonfile from 'jsonfile';
import moment from 'moment';
import simpleGit from 'simple-git';

const FILE_PATH = './data.json';
const git = simpleGit();

const startDate = moment('2026-03-15');
const today = moment();
const totalDays = today.diff(startDate, 'days');

const makeCommit = (dayOffset) => {
  if (dayOffset > totalDays) {
    console.log("March 15 se le kar aaj tak saare commits ban gaye!");
    return;
  }

  const DATE = moment(startDate).add(dayOffset, 'days').format();
  const commitsForToday = Math.floor(Math.random() * 4) + 3;

  const commitLoop = (count) => {
    if (count === 0) {
      makeCommit(dayOffset + 1);
      return;
    }

    const data = { date: DATE, count };
    jsonfile.writeFile(FILE_PATH, data, () => {
      git.add([FILE_PATH]).commit(DATE, { '--date': DATE }, () => commitLoop(count - 1));
    });
  };

  commitLoop(commitsForToday);
};

makeCommit(0);
