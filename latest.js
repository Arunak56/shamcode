//url:logautonewtarget //url:logauto.js 
var pragmaticTables = 1;
var pragmaticIDs = [204, 227, 230];
var reds = [32, 19, 21, 25, 27, 34, 36, 30, 23, 5, 16, 1, 14, 9, 18, 7, 12, 3];
var tablesID = ['7x0b1tgh7agmf6hv', '48z5pjps3ntvqc1b', 'vctlz20yfnmp1ylr','lkcbrbdckjxajdol', 'wzg6kdkad1oe7m5k', /*'GoldVaultRo00001',*/'XxxtremeLigh0001','LightningTable01','hiey8yx1hkkgqawl' , '01rb77cq1gtenhmo', '8clwnwrupuvf0osq','o4vjrhh5rtwimgi3',/*'qtkjorzrlqeb6hrd',*/'oqa3v7a2t25ydg5e','p675txa7cdt6za26','pv5q45yjhasyt46y', 'PorROU0000000001', /*'n4jwxsz2x4tqitvx',*/ 'zosmk25g2f768o52', 'r5aw9yumyaxgnd90'];
var tableDealers = {};
var tableDealerSpins = {};
var tableNames = [];
var tableNumbers = {};
var tconfirmations = {};
var longtNumbers = {};
var lastNumbers = [];
var recommendTexts = {};
var tableStreak = {};
var chartsData = {};
var chart = null;
var chartShown = false;
var POCKETS = 9;
var tablesHotStreak = [];
var top10Dealers = {};
var extra = '';
var Delay = 1;
var hitrates = [];
var hitratesText = [];
var whatToBet = [[], [], [], [], [], []];
var hitNumbers = [];
var rulesHit = 0;
var wins = 0;
var total = 0;
var hconfirmations = [1, 1, 1, 1, 1, 1];
var hdistances = [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];

recommendTexts[0] = ['Lowest Distance & Confirmed Spins', 'Highest Distance & Confirmed Spins', 'Only Lowest Distance', 'Only Highest Distance'];
recommendTexts[1] = ['Only (-)', 'Only (+)', 'Only (- & -1)', 'Only (- & +1)', 'Only (+ & -1)', 'Only (+ & +1)'];

function loadScripts(url) {
    var scripts = document.createElement('script');
    scripts.src = url;
    document.getElementsByTagName('head')[0].appendChild(scripts);
}
var ndI = 0;


function getTableConfirmedSpins() {
    return 0;
}



function checkHitRate(tid) {
    var hitrates = [];
    var hitratesText = [];
    if (recommendBets == 0) {
        for (var hit = 0; hit <= 3; hit++) {
            rulesHit = hit;
            wins = 0;
            total = 0;
            ndI = longtNumbers[tid].length - 1;
            hitNumbers = [];
            whatToBet[0] = [];
            whatToBet[1] = [];
            whatToBet[2] = [];
            whatToBet[3] = [];
            whatToBet[4] = [];
            whatToBet[5] = [];
            hconfirmations = [1, 1, 1, 1, 1, 1];
            hdistances = [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];
            while (true) {
                if (ndI == 0) {
                    break;
                }
                ndI--;
                hitNumbers.push(longtNumbers[tid][ndI]);
                calculateHitrate();
            }
            if (total > 0) {
                hitrates.push(Number(((wins / total) * 100).toFixed(2)));
                hitratesText.push(`${wins}/${total}`);
            } else {
                hitrates.push(Number(0).toFixed(2));
                hitratesText.push('0/0');
            }
        }
    }
    if (recommendBets == 1) {
        for (var hit = 0; hit <= 5; hit++) {
            rulesHit = hit;
            wins = 0;
            total = 0;
            ndI = longtNumbers[tid].length - 1;
            hitNumbers = [];
            whatToBet[0] = [];
            whatToBet[1] = [];
            whatToBet[2] = [];
            whatToBet[3] = [];
            whatToBet[4] = [];
            whatToBet[5] = [];
            hconfirmations = [1, 1, 1, 1, 1, 1];
            hdistances = [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];
            while (true) {
                if (ndI == 0) {
                    break;
                }
                ndI--;
                hitNumbers.push(longtNumbers[tid][ndI]);
                calculateHitrate();
            }
            if (total > 0) {
                hitrates.push(Number(((wins / total) * 100).toFixed(2)));
                hitratesText.push(`${wins}/${total}`);
            } else {
                hitrates.push(Number(0).toFixed(2));
                hitratesText.push(`0/0`);
            }
        }
    }
    return [hitrates, hitratesText];
}

function getLossStreaks(wins) {
    const streaks = [];
    let count = 0;
    for (const win of wins) {
        if (!win) {
            count++;
        } else {
            if (count > 0) streaks.push(count);
            count = 0;
        }
    } // Handle last streak if it ends with losses 
    if (count > 0) streaks.push(count);
    return streaks;
}

function isHotStreak(data) {
    let lossGap = 0;
    let hasWin = false;
    for (let i = 0; i < data.length; i++) {
        if (data[i] === true) {
            hasWin = true;
            lossGap = 0; // reset gap when we hit a win 
        } else {
            lossGap++;
            if (lossGap > 1) {
                return false; // more than 1 loss in a row between wins 
            }
        }
    }
    return hasWin;
}

function checkHot(table, side = false) {
    var data = tableStreak[table];
    var winAmounts = getLossStreaks(data);
    if (winAmounts.length == 0) {
        document.getElementById('hotstreak' + table).style.visibility = '';
        return true;
    }
    return isHotStreak(data); //document.getElementById('hotstreak'+table).style.visibility = ''; 
}

function calculateHitrate() {}
var lastNS = {};
for (var i = 0; i < tablesID.length + pragmaticTables; i++) {
    tableNumbers[i] = [];
    longtNumbers[i] = [];
    tconfirmations[i] = [0, 0, 0, 0, 0, 0];
    lastNS[i] = [];
}

function isNumeric(str) {
    if (typeof str != "string") return false // we only process strings!
    return !isNaN(str) && // use type coercion to parse the _entirety_ of the string (`parseFloat` alone does not do this)... 
        !isNaN(parseFloat(str)) // ...and ensure strings of whitespace fail
}

function readStreak(table, numbers, side = false) {
    if (!isNumeric(table.toString())) {
        return false;
    }
    tableStreak[table] = [];
    for (var i = numbers.length - 5; i > 0; i--) {
        var dist = findDistance(numbers[i], numbers[i - 1]);
        var r = countPockets(numbers[i - 1], dist[0], dist[1]);
        if (side) {
            r = countPockets(r, 18);
        }
        if (i - 2 >= 0) {
            tableStreak[table].push(doPlace(r, POCKETS).indexOf(numbers[i - 2]) != -1);
        }
    }
}

function readHotAndStreak(tid) {
    if (!isNumeric(tid.toString())) {
        return false;
    }
    readStreak(tid, tableNumbers[tid]);
    var ret = checkHot(tid);
    tablesHotStreak[tid] = [ret, false];
    document.getElementById('hotstreak' + tid).style.visibility = 'hidden';
    if (!ret) {
        readStreak(tid, tableNumbers[tid], true);
        ret = checkHot(tid, true);
        tablesHotStreak[tid] = [ret, true];
        if (ret) {
            document.getElementById('hotstreak' + tid).style.visibility = '';
        }
    } else {
        document.getElementById('hotstreak' + tid).style.visibility = '';
    }
}

function formatLocal(utcString, extraOffsetHours = 0) {
    const [datePart, timePart] = utcString.split(' ');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hour, minute, second] = timePart.split(':').map(Number); // Create a true UTC date 
    const utcDate = new Date(Date.UTC(year, month - 1, day, hour, minute, second)); // Add any extra fixed offset (optional)
    const offsetMs = extraOffsetHours * 60 * 60 * 1000;
    const adjustedDate = new Date(utcDate.getTime() + offsetMs); // Format in user's local time 
    const y = adjustedDate.getFullYear();
    const m = String(adjustedDate.getMonth() + 1).padStart(2, '0');
    const d = String(adjustedDate.getDate()).padStart(2, '0');
    const h = String(adjustedDate.getHours()).padStart(2, '0');
    const min = String(adjustedDate.getMinutes()).padStart(2, '0');
    const s = String(adjustedDate.getSeconds()).padStart(2, '0');
    return `${y}-${m}-${d} ${h}:${min}:${s}`;
}
let latestSession = [];

function getRightTime(original) {
    return formatLocal(original, 8);
}
let useDTSpins = true;

function dtspins() {
    useDTSpins = !useDTSpins;
}
var socket = io('http://54.38.159.96');
 // Listen for messages 
socket.on('pragmaticTablesUpdate', function(data) { //console.log(data);
    var tid = pragmaticIDs.indexOf(Number(data[1]));
    if (tid != -1) {
        tid = tablesID.length + tid;
        var results = data[0];
        var txt = ' ';
        tableNumbers[tid] = [];
        longtNumbers[tid] = [];
        for (var i = 0; i < 12; i++) {
            var num = Number(data[0][i]);
            tableNumbers[tid].push(num);
            var isRed = reds.indexOf(num) != -1;
            var color = '2bff47'
            if (isRed) {
                color = 'ff3d3d';
            } else if (num != 0) {
                color = 'fff';
            }
            var extra = '';
            if (i == 0) {
                extra = 'background-color: #737373; padding:4px;';
            }
                    txt += `<span style="color:#${color}; ${extra}">${num}</span>&nbsp;`;
        }
        for (var i = 0; i < 20; i++) {
            longtNumbers[tid].push(data[0][i]);
        }
        document.getElementById(`numbers_table_${tid}`).innerHTML = txt;
        readHotAndStreak(tid);
        if (tableJoined != null) {
            if (joinedID != -1) {
                checkForPredictions(joinedID);
                if (recommendBets != -1) {
                    var hitrs = checkHitRate(joinedID);
                    var originText = recommendTexts[recommendBets];
                    for (var h = 0; h < recommendTexts[recommendBets].length; h++) {
                        document.getElementById('rsettings').children[1].children[h].children[0].innerText = `${originText[h]} (${hitrs[0][h]}% [${hitrs[1][h]}])`;
                    }
                    var selectedRule = rset.getIndex();
                    if (selectedRule == -1) {
                        selectedRule = 0;
                    }
                    document.getElementById('selectrset').innerHTML = `${originText[selectedRule]} (${hitrs[0][selectedRule]}% [${hitrs[1][selectedRule]}])`;
                }
            }
        }
        lastNS[tid] = [];
        tconfirmations[tid] = [0, 0, 0, 0, 0, 0];
        var cspins = 0;
        for (var zz = tableNumbers[tid].length - 1; zz > 0; zz--) {
            lastNS[tid].push(tableNumbers[tid][zz]);
            if (lastNS[tid].length >= 3) { //cspins = getTableConfirmedSpins(tid);
            }
        }
        if (cspins == 0) { //document.getElementById(`cts${tid}`).innerHTML = '';
        } else { //document.getElementById(`cts${tid}`).innerHTML = ``;
        }
    }
});
socket.on('tablesCharts', function(data) {
    chartsData = data[0];
});
socket.on('dealersData', function(data) {
    console.log(data);
    if (joinedID == -1) {
        return;
    }
    if (Object.keys(data).indexOf(tablesID[joinedID]) != -1) {
        data = data[tablesID[joinedID]];
        if (data.this_table.length == 0 && waitForAnswer) {
            if (data.other_table.length == 0) {
                document.getElementById('tinfo').innerHTML = 'Waiting for Dealer Data';
                return;
            }
        }
    }
    waitForAnswer = false;
    let response = data.this_table;
    let mainresponse = response.length;
    let onlyFirst = false;
    let txt = '';
    if (response.length > 0) {
        if (response.length > 1) {
            DealerAvg = Math.round(Number(response[0][1]));
        } else {
            DealerAvg = Math.round(Number(response[0][1]));
        }
        latestSession = [response[0][6], Math.round(Number(response[0][1]))] 
        showChart(joinedID, response[0][6], Math.round(Number(response[0][1])));
        checkForPredictions(joinedID);
        for (var i = 0; i < response.length; i++) {
            if (!onlyFirst) {
    txt = `${txt}
#${response[i][0]}
Avg.dist: ${response[i][1]}, Avg.dev: ${response[i][2]} (${response[i][4]}%), Bias ${Number(response[i][7]).toFixed(2)} - ${response[i][5]}
`;
} else {
    txt = `${txt}
#${response[i][0]}
Avg.dist: ${response[i][1]}, Avg.dev: ${response[i][2]} - ${response[i][5]}
`;
}
            onlyFirst = true;
        }
    } else {
        DealerAvg = 0;
    }
    document.getElementById('dealersession_this_tables').innerHTML = txt;
    response = data.other_table;
    txt = '';
    if (response.length > 0) {
        if (mainresponse == 0) {
            DealerAvg = Math.round(Number(response[0][1]));
        }
        for (var i = 0; i < response.length; i++) {
    if (response[i][3] == tablesID[joinedID]) {
        continue;
    }

    txt = `${txt}
#${response[i][0]}
${tableNames[tablesID.indexOf(response[i][3])]}
Avg.dist: ${response[i][1]}, Avg.dev: ${response[i][2]} - ${response[i][5]}
`;
}
    }
    document.getElementById('dealersession_all_tables').innerHTML = txt;
});
socket.on('dealerSpinsData', function(data) {
    let keys = Object.keys(data);
    for (let i = 0; i < keys.length; i++) {
        let tid = tablesID.indexOf(keys[i]);
        if (tid != -1) {
            tableDealerSpins[tid] = data[keys[i]];
        }
    }
});
socket.on('dealerUpdate', function(data) {
    let tdd = data[1];
    let tid = tablesID.indexOf(tdd);
    if (tid != -1 && data[0][0] != null) {
        if (tableDealers[tid]) {
            if (tableDealers[tid] != data[0][0]) {
                if (joinedID != -1 && tid == joinedID) {
                    readDealerAvgByTable(joinedID);
                }
            }
        }
        tableDealers[tid] = data[0][0];
        let timespent = Math.floor(data[0][1] / 60000);
        let dealerSpins = Number(data[0][2]);
        tableDealerSpins[tid] = dealerSpins;
        let longnums = longtNumbers[tid];
        let tbtravel = [];
        let usespins = Math.min(tableDealerSpins[tid], longnums.length);
        if (!useDTSpins) {
            usespins = longnums.length;
        }
        let tbavg = 0;
        if (usespins > 1) {
            for (let x = 1; x < usespins; x++) {
                tbtravel.push(findSignedTravel(longnums[x], longnums[x - 1]));
            }
            tbavg = tbtravel.reduce((sum, value) => sum + value, 0) / tbtravel.length;
        }
        let extra = '';
        if (top10Dealers[tdd]) {
            if (top10Dealers[tdd].indexOf(tableDealers[tid]) != -1) {
                extra = '[GOOD] ';
            }
        }
const dealerEl = document.getElementById(`dealer_${tdd}`);
if (dealerEl) {
    dealerEl.innerHTML = `${extra}Dealer: ${tableDealers[tid]} (${tbavg.toFixed(2)} bias) - ${timespent}m`;
}
    }
}); 
socket.on('tablesChartsUpdate', function(data) {
    if (!chartsData || !data || !data[0]) return;

    if (!chartsData[data[0]]) {
        chartsData[data[0]] = [];
    }

    chartsData[data[0]].push([data[1], data[2]]);

    if (joinedID !== -1 && chartShown) {
        if (tablesID[joinedID] === data[0]) {
            const tid = tablesID[joinedID];
            let chartData = chartsData[tid].map(item => ({
                x: getRightTime(item[0]),
                y: parseFloat(item[1])
            }));

            const { peakLine, lowLine } = calculatePeakLowRange(chartData);

            chart.data.datasets[0].data = chartData;
            chart.data.datasets[1].data = peakLine;
            chart.data.datasets[2].data = lowLine;
            chart.update();
        }
    }
});
socket.on('ChartsLastPointUpdate', function(data) {
    let latest = chartsData[data[0]].length - 1;
    chartsData[data[0]][latest][1] = data[1];
    if (joinedID != -1 && chartShown) {
        if (tablesID[joinedID].indexOf(data[0]) != -1) {
            const tid = tablesID[joinedID];
            let chartData = chartsData[tid].map(item => ({
                x: getRightTime(item[0]),
                y: parseFloat(item[1])
            }));
            const {
                peakLine,
                lowLine
            } = calculatePeakLowRange(chartData);
            chart.data.datasets[0].data = chartData;
            chart.data.datasets[1].data = peakLine;
            chart.data.datasets[2].data = lowLine;
            chart.update();
        }
    }
});
socket.on('tablesDataPragmatic', function(data) {
    for (var i = 0; i < data[3].length; i++) {
        var idd = data[3][i];
        if (pragmaticIDs.indexOf(idd) != -1) {
            var tname = data[0][idd];
            var tid = tablesID.length + pragmaticIDs.indexOf(idd);
            tableNumbers[tid] = [];
            longtNumbers[tid] = data[2][idd];
            var url = data[1][idd];
            var txt = '';
            for (var x = 0; x < 12; x++) {
                var num = Number(data[2][idd][x]);
                tableNumbers[tid].push(num);
                var isRed = reds.indexOf(num) != -1;
                var color = '2bff47'
                if (isRed) {
                    color = 'ff3d3d';
                } else if (num != 0) {
                    color = 'fff';
                }
                var extra = '';
                if (x == 0) {
                    extra = 'background-color: #737373; padding:4px;';
                }
                    txt += `<span style="color:#${color}; ${extra}">${num}</span>&nbsp;`;

            }
            lastNS[tid] = [];
            tconfirmations[tid] = [0, 0, 0, 0, 0, 0];
            var cspins = 0;
            for (var zz = tableNumbers[tid].length - 1; zz >= 0; zz--) {
                lastNS[tid].push(tableNumbers[tid][zz]);
                if (lastNS[tid].length >= 3) { // cspins = getTableConfirmedSpins(tid); 
                }
            }
            var extra = `
                            `;
            if (cspins == 0) {
                extra = `
                            `;
            }
            document.getElementById('tables').innerHTML += `${extra}${tname}`;
            document.getElementById(`numbers_table_${tid}`).innerHTML = txt;
            readHotAndStreak(tid);
        }
    }
});
socket.on('tablesData', function(data) {
    if (data.type == 'lobby.configs') {
        for (var i = 0; i < tablesID.length; i++) {
            var tid = tablesID[i];
            if (typeof data.args.configs[tid] != "undefined") {
                tableNames.push(data.args.configs[tid].title);
            } else {
                tableNames.push('');
            }
        }
    }
    if (data.type == 'lobby.thumbnails') {
        var tbls = Object.keys(data.args.thumbnails);
        for (var i = 0; i < tablesID.length; i++) {
            var tid = tbls.indexOf(tablesID[i]);
            if (tid != -1) {
                var photo = data.args.thumbnails[tbls[tid]].stream;
                var url = data.args.templates['16:9'].L.substring(0, 41);
                var txt = '';
                for (var x = 0; x < 12; x++) {
                    var num = Number(tableNumbers[i][x]);
                    var isRed = reds.indexOf(num) != -1;
                    var color = '2bff47'
                    if (isRed) {
                        color = 'ff3d3d';
                    } else if (num != 0) {
                        color = 'fff';
                    }
                    var extra = '';
                    if (x == 0) {
                        extra = 'background-color: #737373; padding:4px;';
                    }
                    txt += `<span style="color:#${color}; ${extra}">${num}</span>&nbsp;`;

                }
                lastNS[i] = [];
                tconfirmations[i] = [0, 0, 0, 0, 0, 0];
                var cspins = 0;
                for (var zz = tableNumbers[i].length - 1; zz >= 0; zz--) {
                    lastNS[i].push(tableNumbers[i][zz]);
                    if (lastNS[i].length >= 3) { //cspins = getTableConfirmedSpins(i); 
                    }
                }
var extra = `Dealer: Unknown`;

document.getElementById('tables').innerHTML += `${extra}${tableNames[i]}`;

document.getElementById(`numbers_table_${i}`).innerHTML = txt;

readHotAndStreak(i);
            }
        }
    }
    if (data.type == 'lobby.histories') {
        for (var x = 0; x < tablesID.length; x++) {
            var tid = Object.keys(data.args.histories).indexOf(tablesID[x]);
            if (tid != -1) {
                var results = data.args.histories[tablesID[x]].results;
                tableNumbers[x] = [];
                longtNumbers[x] = [];
                for (var i = 0; i < 12; i++) {
                    var num = Number(results[i][0].number);
                    tableNumbers[x].push(num);
                }
                for (var i = 0; i < 29; i++) {
                    var num = Number(results[i][0].number);
                    longtNumbers[x].push(num);
                } //readStreak(x, tableNumbers[x]);
            }
        }
    }
    if (data.type == 'lobby.infos') {
        for (var x = 0; x < tablesID.length; x++) {
            let tidddd = Object.keys(data.args.infos).indexOf(tablesID[x]);
            if (tidddd != -1) {
                const infos = data?.args?.infos;
                if (infos && infos[tablesID[x]]) {
                    tableDealers[x] = infos[tablesID[x]]?.dealer?.name ?? null;
                    document.getElementById(`dealer_${tablesID[x]}`).innerHTML = `Dealer: ${tableDealers[x]}`;
                    tableDealerSpins[x] = 0;
                }
            }
        }
    }
    if (data.type == 'lobby.historyUpdated') {
        var tid = tablesID.indexOf(Object.keys(data.args)[0]);
        if (tid != -1) {
            var results = data.args[tablesID[tid]].results;
            var txt = ' ';
            tableNumbers[tid] = [];
            longtNumbers[tid] = [];
            for (var i = 0; i < 12; i++) {
                var num = Number(results[i][0].number);
                tableNumbers[tid].push(num);
                var isRed = reds.indexOf(num) != -1;
                var color = '2bff47'
                if (isRed) {
                    color = 'ff3d3d';
                } else if (num != 0) {
                    color = 'fff';
                }
                var extra = '';
                if (i == 0) {
                    extra = 'background-color: #737373; padding:4px;';
                }
                    txt += `<span style="color:#${color}; ${extra}">${num}</span>&nbsp;`;

            }
            for (var i = 0; i < 29; i++) {
                var num = Number(results[i][0].number);
                longtNumbers[tid].push(num);
            }
            document.getElementById(`numbers_table_${tid}`).innerHTML = txt;
            readHotAndStreak(tid);
            if (tableJoined != null) {
                if (joinedID != -1) {
                    checkForPredictions(joinedID);
                    if (recommendBets >= 0) {
                        var hitrs = checkHitRate(joinedID);
                        var originText = recommendTexts[recommendBets];
                        for (var h = 0; h < recommendTexts[recommendBets].length; h++) {
                            document.getElementById('rsettings').children[1].children[h].children[0].innerText = `
                        ${
                            originText[h]
                        }(${
                            hitrs[0][h]
                        } % [${
                            hitrs[1][h]
                        }])`;
                        }
                        var selectedRule = rset.getIndex();
                        if (selectedRule == -1) {
                            selectedRule = 0;
                        }
                        document.getElementById('selectrset').innerHTML = `
                        ${
                            originText[selectedRule]
                        }(${
                            hitrs[0][selectedRule]
                        } % [${
                            hitrs[1][selectedRule]
                        }])`;
                    }
                }
            }
            lastNS[tid] = [];
            tconfirmations[tid] = [0, 0, 0, 0, 0, 0];
            var cspins = 0;
            for (var zz = tableNumbers[tid].length - 1; zz >= 0; zz--) {
                lastNS[tid].push(tableNumbers[tid][zz]);
                if (lastNS[tid].length >= 3) { //cspins = getTableConfirmedSpins(tid); 
                }
            }
            if (cspins == 0) {} else {}
        }
    }
});
var rset = null;
var recommendBets = -1;

function settingsChanged() {
    if (recommendBets == -1) {
        return;
    }
    if (tableJoined != null) {
        if (joinedID != -1) {
            checkForPredictions(joinedID);
        }
    }
}

function changeSet() {
    SwitchSide = !SwitchSide;
    if (tableJoined != null) {
        if (joinedID != -1) {
            checkForPredictions(joinedID);
        }
    }
}
const RANGE_WINDOW = 6;

function calculatePeakLowRange(chartData) {
    const recent = chartData.slice(-RANGE_WINDOW).map(p => p.y);
    const low = Math.min(...recent);
    const peak = Math.max(...recent);
    return {
        lowLine: chartData.map(p => ({
            x: p.x,
            y: low
        })),
        peakLine: chartData.map(p => ({
            x: p.x,
            y: peak
        }))
    };
}

function buildCumulative(data) {
    let sum = 0;
    return data.map((v, i) => {
        sum += Number(v);
        return {
            x: i,
            y: sum
        };
    });
}

function buildRollingSlope(cumulativeData, windowSize = 5) {
    return cumulativeData.map((p, i) => {
        if (i < windowSize) {
            return {
                x: p.x,
                y: 0
            };
        }
        return {
            x: p.x,
            y: p.y - cumulativeData[i - windowSize].y
        };
    });
}
const backgroundTextPlugin = {
    id: 'backgroundText',
    beforeDraw(chart) {
        const {
            ctx,
            chartArea
        } = chart;
        if (!chartArea) return;
        const {
            left,
            top,
            bottom,
            width,
            height
        } = chartArea;
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.font = 'bold 80px Arial';
        ctx.fillStyle = 'rgba(255,255,255,0.5)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CW', left + width / 2, top + height * 0.25);
        ctx.fillText('CCW', left + width / 2, bottom - height * 0.25);
        ctx.restore();
    }
};

function showChart(tid, data, avg) {
    data = data.flat();
    console.log(data, avg);
    document.getElementById('chart').style = '';
    const ctx = document.getElementById('winRateChart').getContext('2d');
    Chart.register(backgroundTextPlugin);
    let loadedData = data;
    let chartData = loadedData.map((v, i) => ({
        x: i,
        y: Number(v)
    }));
    console.log(chartData) 
    let cumulativeData = buildCumulative(loadedData);
    let slopeData = buildRollingSlope(cumulativeData, 10);
    const avgLine = chartData.map(p => ({
        x: p.x,
        y: avg
    }));
    const peakLine = chartData.map(p => ({
        x: p.x,
        y: avg + POCKETS
    }));
    const lowLine = chartData.map(p => ({
        x: p.x,
        y: avg - POCKETS
    }));
    const avgLineNeg = chartData.map(p => ({
        x: p.x,
        y: -avg
    }));
    const peakLineNeg = chartData.map(p => ({
        x: p.x,
        y: -(avg + POCKETS)
    }));
    const lowLineNeg = chartData.map(p => ({
        x: p.x,
        y: -(avg - POCKETS)
    }));
    let maxCum = Math.max(...cumulativeData.map(p => Math.abs(p.y)));
    let maxSlope = Math.max(...slopeData.map(p => Math.abs(p.y)));
    let maxAbsY2 = Math.max(maxCum, maxSlope) * 1.1;
    chart = new Chart(ctx, {
        type: 'line',
        data: {
            datasets: [{
                label: 'Travel',
                data: chartData,
                borderColor: '#00ff00',
                borderWidth: 2,
                backgroundColor: 'rgba(0,255,0,0.15)',
                tension: 0.35,
                pointRadius: 3,
                pointHoverRadius: 7,
                pointBackgroundColor: '#00ff00',
                fill: true
            }, {
                label: 'Average',
                data: avgLine,
                borderColor: '#ffaa00',
                borderWidth: 10,
                borderDash: [3, 3],
                pointRadius: 0,
                fill: true
            }, {
                label: 'UPPER RANGE',
                data: peakLine,
                borderColor: '#ff4d4d',
                borderDash: [1, 1],
                borderWidth: 10,
                pointRadius: 0
            }, {
                label: 'LOWER RANGE',
                data: lowLine,
                borderColor: '#7de1ff',
                borderDash: [1, 1],
                borderWidth: 10,
                pointRadius: 0
            }, {
                label: 'UPPER RANGE (Negative)',
                data: lowLineNeg,
                borderColor: '#ff4d4d',
                borderWidth: 10,
                borderDash: [6, 6],
                pointRadius: 0
            }, {
                label: 'LOWER RANGE (Negative)',
                data: peakLineNeg,
                borderColor: '#7de1ff',
                borderWidth: 10,
                borderDash: [6, 6],
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            animation: false,
            interaction: {
                mode: 'nearest',
                intersect: false
            },
            plugins: {
                tooltip: {
                    mode: 'nearest',
                    intersect: false,
                    callbacks: {
                        label: function(context) { // Only modify Travel dataset tooltip 
                            if (context.dataset.label === 'Travel') {
                                const index = context.dataIndex;
                                const current = context.raw.y;
                                if (index === 0) {
                                    return [`Travel: ${current}`, `Diff: 0`];
                                }
                                const previous = context.dataset.data[index - 1].y;
                                const diff = current - previous;
                                const sign = diff > 0 ? '+' : '';
                                return [`Travel: ${current}`, `Diff: ${sign}${diff}`];
                            } // Default behavior for other datasets 
                            return `${context.dataset.label}: ${context.raw.y}`;
                        }
                    }
                },
                legend: {
                    labels: {
                        color: 'white'
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    min: 0,
                    ticks: {
                        color: 'white'
                    },
                    grid: {
                        color: 'rgba(255,255,255,0.1)'
                    }
                },
                y: { //min: 0,
                    ticks: {
                        color: 'white'
                    },
                    grid: {
                        color: 'rgba(255,255,255,0.1)'
                    },
                    suggestedMin: -(avg + POCKETS),
                    suggestedMax: (avg + POCKETS)
                }
            }
        }
    });
    chartShown = true;
}
function hideChart() {
    document.getElementById('chart').style = 'display:none;';
    if (!chart) {
        return;
    }
    chart.destroy();
    chartShown = false;
}

function useRecommended() {
    if (recommendBets == -1) {
        recommendBets = 1;
        document.getElementById('changebtn').style.display = ''; //showChart(tablesID[joinedID]);
    } else {
        recommendBets = -1;
        document.getElementById('changebtn').style.display = 'none';
        hideChart();
    }
    var moredsp = 'none';
    if (recommendBets == 1) {
        moredsp = '';
    }
    document.getElementById('rsettings').children[1].children[4].style.display = moredsp;
    document.getElementById('rsettings').children[1].children[5].style.display = moredsp;
    if (recommendBets >= 0) {
        if (!firstTime) {
            firstTime = true;
            rset = new DropDown($('#rsettings'));
            $(function() {
                $(document).click(function() { // close menu on document click 
                    $('.wrap-drop').removeClass('active');
                });
            });
        }
    }
    if (tableJoined != null) {
        if (joinedID != -1) {
            checkForPredictions(joinedID);
            if (recommendBets >= 0) {
                var hitrs = checkHitRate(joinedID);
                var originText = recommendTexts[recommendBets];
                for (var h = 0; h < recommendTexts[recommendBets].length; h++) {
                    document.getElementById('rsettings').children[1].children[h].children[0].innerText = `
                                    ${originText[h]}(${hitrs[0][h]} % [${hitrs[1][h]}])`;
                }
                var selectedRule = rset.getIndex();
                if (selectedRule == -1) {
                    selectedRule = 0;
                }
                document.getElementById('selectrset').innerHTML = `
                                    ${originText[selectedRule]}(${hitrs[0][selectedRule]} % [${hitrs[1][selectedRule]}])`;  

            }
        }
    }
}
var tableJoined = null;
var joinedID = -1;
var firstTime = false;

function jointable(elm, tid) {
    document.getElementById('dealersession_this_tables').innerHTML = '';
    document.getElementById('dealersession_all_tables').innerHTML = '';
    latestSession = [];
    seeSpins = false;
    document.getElementById('cdtspins').innerHTML = 'Check D/T';
    var elms = document.getElementById('tables').children;
    for (var i = 0; i < elms.length; i++) {
        elms[i].style.display = 'none';
    }
    elm.style = '';
    tableJoined = elm.children[1].innerText.toString();
    document.getElementById('tinfo').innerHTML = 'Loading...';
    document.getElementById('backbtn').style = "width: 20%;";
    document.getElementById('tinfo').style = 'font-size:20px; color:#fff;';
    document.getElementById('dealerdata').style = '';
    document.getElementById('addavg').style = 'width: 10px;';
    document.getElementById('subavg').style = 'width: 10px;';
    document.getElementById('dtspins').style = '';
    document.getElementById('cdtspins').style = '';
    if (tableJoined != null) {
        SwitchSide = false; /*if(tablesHotStreak[tid][0]) { SwitchSide = tablesHotStreak[tid][1]; }*/
        document.getElementById('recommend').children[1].setAttribute('data-tg-off', 'EXTRA FUNCTIONS: NO');
        document.getElementById('recommend').children[1].setAttribute('data-tg-on', 'EXTRA FUNCTIONS: YES');
        document.getElementById('rsettings').style = 'display:none;';
        document.getElementById('recommend').children[2].innerHTML = 'Switch side';
        document.getElementById('recommend').style = '';
        joinedID = tid;
        if (joinedID != -1) {
            readDealerAvg(joinedID);
            readDealerAvgByTable(joinedID);
            if (recommendBets >= 0) { //showChart(tablesID[joinedID]);
                var hitrs = checkHitRate(joinedID);
                var originText = recommendTexts[recommendBets];
                for (var h = 0; h < recommendTexts[recommendBets].length; h++) {
                    document.getElementById('rsettings').children[1].children[h].children[0].innerText = `
                                    ${originText[h]}(${hitrs[0][h]} % [${hitrs[1][h]}])`;
                }
                var selectedRule = rset.getIndex();
                if (selectedRule == -1) {
                    selectedRule = 0;
                }
                document.getElementById('selectrset').innerHTML = `
                ${originText[selectedRule]}(${hitrs[0][selectedRule]} % [${hitrs[1][selectedRule]}])`;
            }
        }
    }
}

function exitTable() {
    if (tableJoined != null) {
        if (chartShown) {
            hideChart();
        }
        document.getElementById('dealerdata').style = 'display: none;';
        document.getElementById('recommend').style = 'display:none;';
        document.getElementById('addavg').style = 'display: none;';
        document.getElementById('subavg').style = 'display: none;';
        document.getElementById('dtspins').style = 'display: none;';
        document.getElementById('cdtspins').style = 'display: none;';
        SwitchSide = false;
        joinedID = -1;
        var elms = document.getElementById('tables').children;
        for (var i = 0; i < elms.length; i++) {
            elms[i].style = '';
        }
        tableJoined = null;
        document.getElementById('backbtn').style = "width: 20%; display: none;";
        document.getElementById('tinfo').style = 'visibility:hidden;';
        document.getElementById('tinfo').innerHTML = '';
    }
}
var numbers = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
var numbers_terminals = {};
numbers_terminals[0] = [4, 6];
numbers_terminals[1] = [8];
numbers_terminals[2] = [7, 9];
numbers_terminals[3] = [8];
numbers_terminals[4] = [11];
numbers_terminals[5] = [12, 10];
numbers_terminals[6] = [11];
numbers_terminals[7] = [14, 2];
numbers_terminals[8] = [15, 13, 3, 1];
numbers_terminals[9] = [14, 2];
numbers_terminals[10] = [17, 5];
numbers_terminals[11] = [18, 16, 6, 4];
numbers_terminals[12] = [17, 5];
numbers_terminals[13] = [20, 23];
numbers_terminals[14] = [9, 21, 7, 19];
numbers_terminals[15] = [8, 20];
numbers_terminals[16] = [11];
numbers_terminals[17] = [12, 24, 10, 22];
numbers_terminals[18] = [11, 23];
numbers_terminals[19] = [14, 26];
numbers_terminals[20] = [13, 25, 15, 27];
numbers_terminals[21] = [14, 26];
numbers_terminals[22] = [17, 29];
numbers_terminals[23] = [18, 30, 16, 28];
numbers_terminals[24] = [17, 29];
numbers_terminals[25] = [20, 32];
numbers_terminals[26] = [19, 31, 33, 21];
numbers_terminals[27] = [20, 32];
numbers_terminals[28] = [23, 35];
numbers_terminals[29] = [22, 34, 24, 36];
numbers_terminals[30] = [23, 35];
numbers_terminals[31] = [26];
numbers_terminals[32] = [25, 27];
numbers_terminals[33] = [26];
numbers_terminals[34] = [29];
numbers_terminals[35] = [28, 30];
numbers_terminals[36] = [29];
var lastPrediction = -1;
var winsP = 0;
var totalP = 0;
var WLStreak = [];
var SwitchSide = false;
var tablesHotStreak = [];

function calculatePrediction(n1, n2, dist) {
    if (lastPrediction != -1) {
        var won = doPlace(lastPrediction, POCKETS).indexOf(n2) != -1;
        totalP++;
        if (won) {
            winsP++;
            WLStreak.push('W');
        } else {
            WLStreak.push('L');
        } //console.log(winsP, totalP);
    }
    var r = countPockets(n2, dist, 0);
    if (SwitchSide) {
        r = countPockets(n2, dist, 1);
    }
    lastPrediction = r; //console.log(n1, n2);
    return r;
}
var confirmations = [0, 0, 0, 0, 0, 0];
var currentTravel = [];
var seeSpins = false;

function seespins() {
    seeSpins = !seeSpins;
    if (seeSpins) {
        document.getElementById('cdtspins').innerHTML = 'P spins';
    }
    if (!seeSpins) {
        document.getElementById('cdtspins').innerHTML = 'C spins';
    }
    cdtspins();
}

function checkForPredictions(table) {
    if (waitForAnswer) {
        return;
    }
    cdtspins();
    lastNumbers = [];
    confirmations = [0, 0, 0, 0, 0, 0];
    lastPrediction = -1;
    winsP = 0;
    totalP = 0;
    WLStreak = [];
    for (var i = tableNumbers[table].length - 1; i >= 0; i--) {
        lastNumbers.push(tableNumbers[table][i]);
        if (lastNumbers.length >= 3) {
            lookForPrediction();
        }
    }
}

function findVAArray(array, value) {
    var am = 0;
    for (var i = 0; i < array.length; i++) {
        if (array[i] == value) {
            am++;
        }
    }
    return am;
}
Array.maxi = function(array) {
    return array.indexOf(Math.max.apply(Math, array));
};
Array.mini = function(array) {
    return array.indexOf(Math.min.apply(Math, array));
};
Array.max = function(array) {
    return Math.max.apply(Math, array);
};
Array.min = function(array) {
    return Math.min.apply(Math, array);
};

function retArrValue(array, value) {
    var indexes = [];
    for (var i = 0; i < array.length; i++) {
        if (array[i] == value) {
            indexes.push(i);
        }
    }
    return indexes;
}

function DropDown(el) {
    this.dd = el;
    this.placeholder = this.dd.children('span');
    this.opts = this.dd.find('ul.drop li');
    this.val = '';
    this.index = -1;
    this.initEvents();
}
DropDown.prototype = {
    initEvents: function() {
        var obj = this;
        obj.dd.on('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).toggleClass('active');
        });
        obj.opts.on('click', function() {
            var opt = $(this);
            obj.val = opt.text();
            obj.index = opt.index();
            obj.placeholder.text(obj.val);
            opt.siblings().removeClass('selected');
            opt.filter(':contains("' + obj.val + '")').addClass('selected');
            settingsChanged();
        }).change();
    },
    getValue: function() {
        return this.val;
    },
    getIndex: function() {
        return this.index;
    }
};

function doRecommend(confs, dists) {
    if (recommendBets == -1) {
        return -1;
    }
    var choosen = -1;
    var settings = rset.getIndex();
    var options = 6 - findVAArray(confs, 0);
    if (recommendBets == 1) {
        /* 0 - 1 + 2 - & -1 3 - & +1 4 + & -1 5 + & +1 */
        if (settings == -1 || settings == 0) {
            choosen = 0;
        } else {
            choosen = settings;
        }
        if (confs[choosen] == 0) {
            choosen = -1;
        }
        return choosen;
    }
    if (settings == -1 || settings == 0) {
        var ci = Array.maxi(confs);
        var di = Array.mini(dists);
        var dis = Array.min(dists);
        var con = Array.max(confs);
        if (findVAArray(confs, con) == 1) {
            if (con > 1) {
                choosen = ci;
            }
        } else if (options > 1) {
            var arrin = retArrValue(confs, con);
            var lowd = [];
            for (var i = 0; i < arrin.length; i++) {
                lowd.push(dists[arrin[i]]);
            }
            if (findVAArray(lowd, Array.min(lowd)) == 1) {
                choosen = arrin[Array.mini(lowd)];
            }
        }
    }
    if (settings == 1) {
        for (var i = 0; i < dists.length; i++) {
            if (dists[i] == Infinity) {
                dists[i] = -1;
            }
        }
        var ci = Array.maxi(confs);
        var di = Array.maxi(dists);
        var dis = Array.max(dists);
        var con = Array.max(confs);
        if (findVAArray(confs, con) == 1) {
            if (con > 1) {
                choosen = ci;
            }
        } else if (options > 1) {
            var arrin = retArrValue(confs, con);
            var lowd = [];
            for (var i = 0; i < arrin.length; i++) {
                lowd.push(dists[arrin[i]]);
            }
            if (findVAArray(lowd, Array.max(lowd)) == 1) {
                choosen = arrin[Array.maxi(lowd)];
            }
        }
    }
    if (settings == 2 && options > 1) {
        var di = Array.mini(dists);
        var dis = Array.min(dists);
        var arrin = retArrValue(dists, dis);
        var lowd = [];
        for (var i = 0; i < arrin.length; i++) {
            lowd.push(dists[arrin[i]]);
        }
        if (findVAArray(lowd, Array.min(lowd)) == 1) {
            choosen = arrin[Array.mini(lowd)];
        }
    }
    if (settings == 3 && options > 1) {
        for (var i = 0; i < dists.length; i++) {
            if (dists[i] == Infinity) {
                dists[i] = -1;
            }
        }
        var di = Array.maxi(dists);
        var dis = Array.max(dists);
        var arrin = retArrValue(dists, dis);
        var lowd = [];
        for (var i = 0; i < arrin.length; i++) {
            lowd.push(dists[arrin[i]]);
        }
        if (findVAArray(lowd, Array.max(lowd)) == 1) {
            choosen = arrin[Array.maxi(lowd)];
        }
    }
    return choosen;
}

function cRecommend(confs, dists, set) {
    if (recommendBets == -1) {
        return -1;
    }
    var choosen = -1;
    var settings = set;
    var options = 6 - findVAArray(confs, 0);
    if (recommendBets == 1) {
        /* 0 - 1 + 2 - & -1 3 - & +1 4 + & -1 5 + & +1 */
        if (settings == -1 || settings == 0) {
            choosen = 0;
        } else {
            choosen = settings;
        }
        if (confs[choosen] == 0) {
            choosen = -1;
        } //console.log(choosen, confs);
        return choosen;
    }
    if (settings == -1 || settings == 0) {
        var ci = Array.maxi(confs);
        var di = Array.mini(dists);
        var dis = Array.min(dists);
        var con = Array.max(confs);
        if (findVAArray(confs, con) == 1) {
            if (con > 1) {
                choosen = ci;
            }
        } else if (options > 1) {
            var arrin = retArrValue(confs, con);
            var lowd = [];
            for (var i = 0; i < arrin.length; i++) {
                lowd.push(dists[arrin[i]]);
            }
            if (findVAArray(lowd, Array.min(lowd)) == 1) {
                choosen = arrin[Array.mini(lowd)];
            }
        }
    }
    if (settings == 1) {
        for (var i = 0; i < dists.length; i++) {
            if (dists[i] == Infinity) {
                dists[i] = -1;
            }
        }
        var ci = Array.maxi(confs);
        var di = Array.maxi(dists);
        var dis = Array.max(dists);
        var con = Array.max(confs);
        if (findVAArray(confs, con) == 1) {
            if (con > 1) {
                choosen = ci;
            }
        } else if (options > 1) {
            var arrin = retArrValue(confs, con);
            var lowd = [];
            for (var i = 0; i < arrin.length; i++) {
                lowd.push(dists[arrin[i]]);
            }
            if (findVAArray(lowd, Array.max(lowd)) == 1) {
                choosen = arrin[Array.maxi(lowd)];
            }
        }
    }
    if (settings == 2 && options > 1) {
        var di = Array.mini(dists);
        var dis = Array.min(dists);
        var arrin = retArrValue(dists, dis);
        var lowd = [];
        for (var i = 0; i < arrin.length; i++) {
            lowd.push(dists[arrin[i]]);
        }
        if (findVAArray(lowd, Array.min(lowd)) == 1) {
            choosen = arrin[Array.mini(lowd)];
        }
    }
    if (settings == 3 && options > 1) {
        for (var i = 0; i < dists.length; i++) {
            if (dists[i] == Infinity) {
                dists[i] = -1;
            }
        }
        var di = Array.maxi(dists);
        var dis = Array.max(dists);
        var arrin = retArrValue(dists, dis);
        var lowd = [];
        for (var i = 0; i < arrin.length; i++) {
            lowd.push(dists[arrin[i]]);
        }
        if (findVAArray(lowd, Array.max(lowd)) == 1) {
            choosen = arrin[Array.maxi(lowd)];
        }
    }
    return choosen;
}
var distances = [Infinity, Infinity, Infinity, Infinity, Infinity, Infinity];

function buildPredictionString(p, pt) {
    var plN = getNPlacing(p);
    var pre = '';
    if (plN.length > 0) {
        pre += `
        ${p}
        n${plN[0]}
        `;
        for (var i = 1; i < plN.length; i++) {
            pre += `
        ${pt[i - 1]}
        n${plN[i]}
        `;
        }
    }
    return pre;
}

function predictNext(outcomes, maxPatternLength = 5) { // Convert array to string for easier pattern matching 
    const history = outcomes.join('');
    const predictions = {}; // Check patterns of different lengths
    for (let length = 1; length <= maxPatternLength; length++) {
        const pattern = history.slice(-length); // current streak // Scan history for the same pattern 
        for (let i = 0; i <= history.length - length - 1; i++) {
            if (history.slice(i, i + length) === pattern) {
                const nextOutcome = history[i + length];
                if (predictions[nextOutcome]) {
                    predictions[nextOutcome]++;
                } else {
                    predictions[nextOutcome] = 1;
                }
            }
        }
    } // If no patterns found, return a default guess 
    if (Object.keys(predictions).length === 0) {
        const last = outcomes[outcomes.length - 1];
        return {
            prediction: last === 'W' ? 'L' : 'W',
            details: predictions
        };
    } // Find the outcome with the highest count 
    let predictedNext = null;
    let maxCount = -1;
    for (const [key, count] of Object.entries(predictions)) {
        if (count > maxCount) {
            maxCount = count;
            predictedNext = key;
        }
    }
    return {
        prediction: predictedNext,
        details: predictions
    };
}
let DealerAvg = 9;

function findTravelDistance(number, target) {
    let best = {
        d: 999,
        dir: 0
    };
    let idx = numbers.indexOf(number);
    let i = idx;
    for (let d = 0; d < 37; d++) {
        if (numbers[i] === target && d < best.d) best = {
            d,
            dir: 0
        };
        i = (i + 1) % 37;
    }
    return best.d;
}

function findSignedTravel(number, target) {
    const n = numbers.length;
    const from = numbers.indexOf(number);
    const to = numbers.indexOf(target); // forward circular distance 
    let d = (to - from + n) % n; // convert to signed range 
    return d <= n / 2 ? d : d - n;
}

function signedTravel(prevNumber, currNumber, wheel) {
    const size = wheel.length;
    const half = Math.floor(size / 2);
    const prevIndex = wheel.indexOf(prevNumber);
    const currIndex = wheel.indexOf(currNumber);
    if (prevIndex === -1 || currIndex === -1) {
        throw new Error("Number not found on wheel");
    }
    let diff = currIndex - prevIndex; // normalize to shortest circular direction 
    if (diff > half) diff -= size;
    if (diff < -half) diff += size;
    return diff;
}
document.addEventListener('keydown', function(event) {
    if (event.key == 't' && joinedID != -1) {
        hideChart() 
        showChart(joinedID, currentTravel, DealerAvg)
    }
});

function cdtspins() {
    if (!seeSpins) {
        hideChart() 
        showChart(joinedID, currentTravel, DealerAvg);
    } else {
        hideChart() 
        showChart(joinedID, latestSession[0], latestSession[1]);
    }
}

function checkTOV() {
    let vousins = [22, 18, 29, 7, 28, 12, 35, 3, 26, 0, 32, 15, 19, 4, 21, 2, 25];
    let longnums = longtNumbers[joinedID];
    let vousinsarr = [];
    for (let x = 0; x < 9; x++) {
        if (vousins.indexOf(longnums[x]) != -1) {
            vousinsarr.push(`
    V`);
        } else {
            vousinsarr.push(`
    TO`);
        }
    }
    return vousinsarr;
}

 function lookForPrediction() {
     var lnl = lastNumbers.length - 2;
     if (lnl <= 0) {
         return;
     }
     var n2 = lastNumbers[lnl];
     var n1 = lastNumbers[lnl - 1];
     var won = lastNumbers[lnl + 1];
     var found = false;
     var results = [n1, -n1];
     var PlayType = ['+', '-', '-'];
     var pelement = document.getElementById('prediction');
     var havePrediction = false;
     var result = n2 - n1;
     var playstr = ['', '', '', '', '', ''];
     var result = calculatePrediction(n2, won, DealerAvg);
     var wlstrk = [];
     var pattern = []; // Example usage: 
     var extra = '';
     if (WLStreak.length == 9) {
         currentTravel = [];
         let longnums = longtNumbers[joinedID];
         let usespins = Math.min(tableDealerSpins[joinedID], longnums.length);
         if (!useDTSpins) {
             usespins = longnums.length;
         }
         if (usespins > 1) {
             for (let x = 1; x < usespins; x++) {
                 currentTravel.push(findSignedTravel(longnums[x], longnums[x - 1]));
             }
         }
         currentTravel.reverse();
         var whistory = [];
         for (var i = 0; i < WLStreak.length; i++) {
             whistory.push(WLStreak[i].substring(29, 30));
         }
         var resultPattern = predictNext(whistory);
         for (var i = WLStreak.length - 1; i >= 0; i--) {
             wlstrk.push(WLStreak[i]);
         }
         var patternwl = resultPattern.prediction;
         if (patternwl == 'W') {
             patternwl = 'WIN';
         } else {
             patternwl = 'LOSE'
         }
         var morextra = '';
         if (Object.keys(resultPattern.details).indexOf('W') != -1) {
             morextra += `W (${resultPattern.details.W})`;
         }
         if (Object.keys(resultPattern.details).indexOf('L') != -1) {
             morextra += `, L (${resultPattern.details.L})`;
         }
         let vto = checkTOV().toString();
         const currentavg = currentTravel.reduce((sum, value) => sum + value, 0) / currentTravel.length;
         let directionuse = signedTravel(n2, won, numbers);
         extra = `Pattern Predicted next: ${patternwl}
     Avg.used ${
         DealerAvg
     }
     Direction: ${
         (!SwitchSide ? 'CW' : 'CCW')
     }
     Spins: ${
         (useDTSpins ? 'D' : 'T')
     }
     `;
     }
document.getElementById('tinfo').innerHTML = `
Prediction: ${result}
W-RATE: <span class="winrate">${((winsP / totalP) * 100).toFixed(2)}%</span>
W / L Streak: ${wlstrk.toString()
  .replace(/W/g, '<span class="win">W</span>')
  .replace(/L/g, '<span class="loss">L</span>')}
${extra
  .replace(/WIN/g, '<span class="win">WIN</span>')
  .replace(/LOSE/g, '<span class="loss">LOSE</span>')
}
`;
 }

function addavg() {
    DealerAvg++;
    checkForPredictions(joinedID);
}

function subavg() {
    DealerAvg--;
    checkForPredictions(joinedID);
}
let waitForAnswer = false;

function readDealerAvgByTable(table) {
    if (!tableDealers[table]) {
        document.getElementById('dealerdata').style = 'display: none;';
        document.getElementById('addavg').style = 'display: none;';
        document.getElementById('subavg').style = 'display: none;';
        document.getElementById('dtspins').style = 'display: none;';
        document.getElementById('cdtspins').style = 'display: none;';
        return;
    }
    document.getElementById('dealersession_this_tables').innerHTML = '';
    document.getElementById('dealersession_all_tables').innerHTML = '';
    document.getElementById('dealermain').innerHTML = `
    Average on ${tableNames[joinedID]}`;
    waitForAnswer = true;
    document.getElementById('tinfo').innerHTML = 'Loading...';
}

function readDealerAvg(table) {}

function addToArray(array, what) {
    for (var i = 0; i < what.length; i++) {
        if (array.indexOf(what[i]) != -1) {
            continue;
        }
        array.push(what[i]);
    }
    return array;
}

function place(num) {
    var mybet = [];
    var bet = [];
    if (num < 0 || num > 36) {
        return mybet;
    }
    var terminals = numbers_terminals[num].length;
    if (terminals == 1) {
        mybet = addToArray(mybet, doPlace(num, 3));
        mybet = addToArray(mybet, doPlace(numbers_terminals[num][0], 3));
    }
    if (terminals == 2) {
        mybet = addToArray(mybet, doPlace(num, 1));
        mybet = addToArray(mybet, doPlace(numbers_terminals[num][0], 3));
        mybet = addToArray(mybet, doPlace(numbers_terminals[num][1], 3));
    }
    if (terminals == 4) {
        mybet = addToArray(mybet, doPlace(num, 1));
        mybet = addToArray(mybet, doPlace(numbers_terminals[num][0], 1));
        mybet = addToArray(mybet, doPlace(numbers_terminals[num][1], 1));
        mybet = addToArray(mybet, doPlace(numbers_terminals[num][2], 1));
        mybet = addToArray(mybet, doPlace(numbers_terminals[num][3], 1));
    }
    return mybet;
}

function getNPlacing(num) {
    var terminals = numbers_terminals[num].length;
    if (terminals == 1) {
        return [3, 3];
    }
    if (terminals == 2) {
        return [1, 3, 3];
    }
    if (terminals == 4) {
        return [1, 1, 1, 1, 1];
    }
}

function doPlace(num, neighbours) {
    var pn = [num];
    var ni = numbers.indexOf(num);
    for (var i = 0; i < neighbours; i++) {
        ni++;
        if (ni > 36) {
            ni = 0;
        }
        pn.push(numbers[ni]);
    }
    var ni = numbers.indexOf(num);
    for (var i = 0; i < neighbours; i++) {
        ni--;
        if (ni < 0) {
            ni = 36;
        }
        pn.push(numbers[ni]);
    }
    return pn;
}

function resultFind(res, won) {
    var usedBet = place(res);
    if (usedBet.indexOf(won) != -1) {
        return true;
    }
    return false;
}

function countPockets(number, pockets, direction) {
    var startFrom = numbers.indexOf(number);
    if (direction == 0) {
        for (var i = 0; i < pockets; i++) {
            startFrom++;
            if (startFrom > 36) {
                startFrom = 0;
            }
        }
    }
    if (direction == 1) {
        for (var i = 0; i < pockets; i++) {
            startFrom--;
            if (startFrom < 0) {
                startFrom = 36;
            }
        }
    }
    return numbers[startFrom];
}

function findDistance(number, target) {
    var terms = [number];
    var Distance = 9999;
    var direction = -1;
    for (var i = 0; i < terms.length; i++) {
        var startFrom = numbers.indexOf(terms[i]);
        for (var x = 0; x <= 36; x++) {
            if (numbers[startFrom] == target) {
                var dist = x;
                if (Distance > dist) {
                    Distance = dist;
                    direction = 0;
                }
            }
            startFrom++;
            if (startFrom > 36) {
                startFrom = 0;
            }
        }
        var startFrom = numbers.indexOf(terms[i]);
        for (var x = 0; x <= 36; x++) {
            if (numbers[startFrom] == target) {
                var dist = x;
                if (Distance > dist) {
                    Distance = dist;
                    direction = 1;
                }
            }
            startFrom--;
            if (startFrom < 0) {
                startFrom = 36;
            }
        }
    }
    return [Distance, direction];
}