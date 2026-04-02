

const api = "http://localhost:3000/players";


function checkNumber(num) {
    num = num.trim();
    if (!num || isNaN(num) || Number(num) <= 0) {
        alert(`Please enter a valid number greater than 0`);
        return false;
    }
    return true;
}
function checkString(str) {
    if (!str.trim()) {
        alert("Please enter all columns");
        return false;
    }
    return true;
}
let dprofile = document.getElementById('dprofile')
let sections = document.getElementsByClassName('displaying')

function hideDisplaying() {
   
    for (let i = 0; i < sections.length; i++) {
        sections[i].style.display = "none";
    }
}

// Show all displaying sections
function showDisplaying() {
    
    for (let i = 0; i < sections.length; i++) {
        sections[i].style.display = "flex"; 
    }
}
hideDisplaying();

function handleFormSubmit(event) {
    event.preventDefault();
   
    let playerId = event.target.playerId.value;
    let name = event.target.name.value;
    let dateOfBirth = event.target.dateOfBirth.value;
    let photoURL = event.target.photoURL.value;
    let birthPlace = event.target.birthPlace.value;
    let career = event.target.career.value;
    let noOfMatches = event.target.noOfMatches.value;
    let totalRuns = event.target.totalRuns.value;
    let fifties = event.target.fifties.value;
    let centuries = event.target.centuries.value;
    let wickets = event.target.wickets.value;
    let average = event.target.average.value;

    if (!checkString(name) ||
        !checkString(dateOfBirth) ||
        !checkString(photoURL) ||
        !checkString(birthPlace) ||
        !checkString(career) ||
        !checkNumber(noOfMatches) ||
        !checkNumber(totalRuns) ||
        !checkNumber(fifties) ||
        !checkNumber(centuries) ||
        !checkNumber(wickets) ||
        !checkNumber(average)
    ) {
        return;
    }
    let playerDetails = {
        name,
        dateOfBirth,
        photoURL,
        birthPlace,
        career,
        noOfMatches,
        totalRuns,
        fifties,
        centuries,
        wickets,
        average

    }
    if (playerId) {
        axios.put(`${api}/${playerId}`, playerDetails).then(() => {
            dprofile.append(editbtn)
            alert("updated")
            event.target.reset()
        })
    } else {
        console.log(playerDetails)
        axios.post(api, playerDetails).then((res) => {
            alert("success")



            event.target.reset()
        })
            .catch((err) => {
                alert(err.message)
                alert("may be you entered same name")
            })

    }

}

//success

//search
const searchinput = document.getElementById('search')

const searchbtn = document.getElementById('searchbtn')


searchbtn.addEventListener(('click'), (event) => {
    event.preventDefault();

    const searchValue = searchinput.value;

    const playerImg = document.getElementById('playerImg');

    const dname = document.getElementById('dname');
    dname.innerHTML = "";

    const ddob = document.getElementById('ddob')
    ddob.innerHTML = ""

    const dbplace = document.getElementById('dbplace')
    dbplace.innerHTML = ""

    const dcareer = document.getElementById('dcareer')
    dcareer.innerHTML = ""

    const playerTable = document.getElementById('stats')
    playerTable.innerHTML = ""



    axios.get(`${api}/${searchValue}`).then((res) => {
        console.log(res.data)
        if (res.data.length > 0) {
           showDisplaying()
            const player = res.data[0];
            console.log(player)

            const existingEditBtn = document.getElementById("editbtn");
            if (existingEditBtn) {                        //remove exististing edit button
                existingEditBtn.remove();
            }
            const editbtn = document.createElement('button')
            editbtn.textContent = "Edit"
            editbtn.id = "editbtn"
            editbtn.addEventListener('click', (event) => {
                event.preventDefault();

               
                hideDisplaying()
                document.querySelector('input[name="name"]').value = player.name;
                document.querySelector('input[name="dateOfBirth"]').value = player.dateOfBirth;
                document.querySelector('input[name="photoURL"]').value = player.photoURL;
                document.querySelector('input[name="birthPlace"]').value = player.birthPlace;
                document.querySelector('input[name="career"]').value = player.career;
                document.querySelector('input[name="noOfMatches"]').value = player.noOfMatches;
                document.querySelector('input[name="totalRuns"]').value = player.totalRuns;
                document.querySelector('input[name="fifties"]').value = player.fifties;
                document.querySelector('input[name="centuries"]').value = player.centuries;
                document.querySelector('input[name="wickets"]').value = player.wickets;
                document.querySelector('input[name="average"]').value = player.average;

                document.querySelector('input[name="playerId"]').value = player.id;
            })
            dprofile.append(editbtn)




            // ✅ assign the first result  playerdetails
           
            playerImg.src = player.photoURL;
            playerImg.alt = player.name;
            //clear
            let nameh3 = document.createElement('h3')
            nameh3.textContent = player.name;
            dname.appendChild(nameh3)   //success

            let ddobh3 = document.createElement('h3')
            ddobh3.textContent = player.dateOfBirth.toUpperCase();
            ddob.appendChild(ddobh3)   //success

            let dbplaceh3 = document.createElement('h3')
            dbplaceh3.textContent = player.birthPlace.toUpperCase();
            dbplace.appendChild(dbplaceh3)

            let careerp = document.createElement('p')
            careerp.textContent = player.career;
            dcareer.appendChild(careerp)

            playerTable.innerHTML = `
         <tr><th>No Of Matches : </th><td>${player.noOfMatches}</td></tr>
         <tr><th>Total Runs : </th><td>${player.totalRuns}</td></tr>
         <tr><th>Fifties: </th><td>${player.fifties}</td></tr>
         <tr><th>Centuries : </th><td>${player.centuries}</td></tr>
         <tr><th>Average: </th><td>${player.average}</td></tr>
         <tr><th>Wickets: </th><td>${player.wickets}</td></tr>`;


            searchinput.value = ""
        }

    }).catch((err) => {
        dprofile.style.display = "none";
        console.error("Error fetching player:", err);
        alert("Something went wrong while fetching player details. Please try again");
        return;
    })

})
//success
