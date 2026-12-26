//
// This is only a SKELETON file for the 'Matrix' exercise. It's been provided as a
// convenience to get you started writing code faster.
//

export class Matrix {
  constructor(string) {
    this.matrix = string;
  }

  set rows(val) {
    this.rows = val;
  }

  set columns(val) {
    this.columns = val;
  }

  get rows() {
    return this.matrix
      .split('\n')
      .map((row) => row.split(' ').map((num) => Number(num)));
  }

  get columns() {
    const colHeight = this.rows.length;
    const numOfCols = this.rows[0].length;
    const columns = [];
    for (let i = 0; i < numOfCols; i++) {
      columns.push([]);
      for (let j = 0; j < colHeight; j++) {
        columns[i].push(this.rows[j][i]);
      }
    }
    return columns;
  }
}
