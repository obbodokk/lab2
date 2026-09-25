function filterFailed(data, passScore = 60) {
    const failedStudents = [];
    for (const student of data) {
        if (student.score < passScore) {
            failedStudents.push(student.name);
        }
    }
    return failedStudents;
}
module.exports = filterFailed;