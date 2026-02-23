// DOM ELEMENTS

const jobList = document.getElementById('jobList');
const emptyState = document.getElementById('emptyState')
const totalCount = document.getElementById('totalCount');
const interviewCount = document.getElementById('interviewCount');
const rejectedCount = document.getElementById('rejectedCount');
const count = document.getElementById('count');
const ofCount = document.getElementById('ofCount')
const btnAll = document.getElementById('btnAll');
const btnInterview = document.getElementById('btnInterview');
const btnRejected = document.getElementById('btnRejected');


// UPDATE COUNTS 

function updateCounts() {

    const allCards = jobList.querySelectorAll('.jobCard');
    const interviewCards = jobList.querySelectorAll('[data-status="interview"]');
    const rejectedCards = jobList.querySelectorAll('[data-status="rejected"]');


    // Top summary cards
    totalCount.innerText = allCards.length;
    interviewCount.innerText = interviewCards.length;
    rejectedCount.innerText = rejectedCards.length;

    // Active button check
    const isAllSelected = btnAll.classList.contains('bg-blue-600');
    const isInterviewSelected = btnInterview.classList.contains('bg-blue-600');
    const isRejectedSelected = btnRejected.classList.contains('bg-blue-600');

    //  CUSTOM DISPLAY LOGIC 


    if (isAllSelected) {
       
        count.innerText = allCards.length;
        ofCount.innerText = "";
    }

    else if (isInterviewSelected) {
        
        count.innerText = interviewCards.length;
        ofCount.innerText = " of " + allCards.length;
    }

    else if (isRejectedSelected) {

        count.innerText = rejectedCards.length;
        ofCount.innerText = " of " + allCards.length;
    }


    //  EMPTY STATE 

    if ( (isInterviewSelected && interviewCards.length === 0) ||

        (isRejectedSelected && rejectedCards.length === 0) ||

        (isAllSelected && allCards.length === 0)
    ) 
    {
        emptyState.classList.remove('hidden');
    }
     else {
        emptyState.classList.add('hidden');
    }
}

 
// CARD ACTION 

jobList.addEventListener('click', function (event) {

    const card = event.target.closest('.jobCard');

    if (!card) return;

    const statusBtn = card.querySelector('.jobStatus');






    if (event.target.classList.contains('btnCardInterview')) {

        card.dataset.status = 'interview';

        statusBtn.innerText = 'Interview';
        statusBtn.className = 'jobStatus px-4 py-2 bg-amber-600 text-white font-bold rounded-xl my-4';
        statusBtn.classList.remove('hidden');
    }




    if (event.target.classList.contains('btnCardRejected')) {

        card.dataset.status = 'rejected';
        statusBtn.innerText = 'Rejected';
        statusBtn.className = 'jobStatus px-4 py-2 bg-red-600 text-white font-bold rounded-xl my-4';
        statusBtn.classList.remove('hidden');
    }

    if (event.target.classList.contains('btnDelete')) {

        card.remove();
    }

    updateCounts();
});


// FILTER 

function filter(button) {

    document.querySelectorAll('.filterBtn').forEach(function (btn) {

        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('bg-cyan-500');

    });

    button.classList.remove('bg-cyan-500');
    button.classList.add('bg-blue-600', 'text-white');

    jobList.querySelectorAll('.jobCard').forEach(function (card) {

        if (button === btnAll) {
            card.style.display = 'block';
        }

        else if (card.dataset.status === button.innerText.toLowerCase()) {
            card.style.display = 'block';
        }

        else {
            card.style.display = 'none';
        }

    });

    updateCounts();
}


// BUTTON EVENTS 

function handleAllClick() {
    filter(btnAll);
}

function handleInterviewClick() {
    filter(btnInterview);
}

function handleRejectedClick() {
    filter(btnRejected);
}

btnAll.onclick = handleAllClick;

btnInterview.onclick = handleInterviewClick;

btnRejected.onclick = handleRejectedClick;

// INITIAL CALL 

updateCounts();









