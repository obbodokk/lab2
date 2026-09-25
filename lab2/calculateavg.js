// программист 1(Денис)
function calculateAverage(data) {
    let totalScore = 0;
    for (const student of data) {
        totalScore += student.score;
    }
    return totalScore / data.length;
}
