function calculateAverage(data) {
    let totalScore = 0;
    for (const student of data) {
        totalScore += student.score;
    }
    return totalScore / data.length;
}
module.exports = calculateAverage;