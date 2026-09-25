// программист 3
function filterFailed(data, passScore = 60) {
    let failedNames = [];
    for (const student of data) {
        if (student.score < passScore) {
            failedNames.push(student.name);
        }
    }
    return failedNames;
}
