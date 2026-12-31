var busyStudent = function(startTime, endTime, queryTime) {
    let cnt = 0;
    for (let i = 0; i < startTime.length; i++) {
        if (startTime[i] <= queryTime && queryTime <= endTime[i]) cnt++;
    }
    return cnt;
};
