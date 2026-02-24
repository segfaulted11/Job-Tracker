let intviewNumber = document.getElementById("intviewNumber")
let rejectNumber = document.getElementById("rejectNumber")

// Select all cards
let allCards = document.querySelectorAll(".Card")

allCards.forEach(card => {

  let interviewButton = card.querySelector(".interviewButton")
  let rejectButton = card.querySelector(".rejectButton")
  let notAppliedButton = card.querySelector(".notAppliedButton")

 // Interview
interviewButton.addEventListener("click", () => {
  let existingStatus = card.querySelector(".statusBadge")

  // If already "Reject", switch to "Interview"
  if(existingStatus){
    if(existingStatus.innerText === "Reject"){
      existingStatus.innerText = "Interview"
      // update counters
      rejectNumber.innerText = Number(rejectNumber.innerText) - 1
      intviewNumber.innerText = Number(intviewNumber.innerText) + 1
    }
    // If already "Interview", do nothing
    return
  } else {
    // No status yet → create new
    notAppliedButton.style.display = "none"
    let createBtn = document.createElement("button")
    createBtn.classList.add("btn","btn-soft","statusBadge")
    createBtn.innerText = "Interview"
    let referenceNode = card.children[4]
    card.insertBefore(createBtn, referenceNode)
    // update counter
    intviewNumber.innerText = Number(intviewNumber.innerText) + 1
  }
})

// Reject
rejectButton.addEventListener("click", () => {
  let existingStatus = card.querySelector(".statusBadge")

  // If already "Interview", switch to "Reject"
  if(existingStatus){
    if(existingStatus.innerText === "Interview"){
      existingStatus.innerText = "Reject"
      // update counters
      intviewNumber.innerText = Number(intviewNumber.innerText) - 1
      rejectNumber.innerText = Number(rejectNumber.innerText) + 1
    }
    // If already "Reject", do nothing
    return
  } else {
    // No status yet → create new
    notAppliedButton.style.display = "none"
    let createBtn = document.createElement("button")
    createBtn.classList.add("btn","btn-soft","statusBadge")
    createBtn.innerText = "Reject"
    let referenceNode = card.children[4]
    card.insertBefore(createBtn, referenceNode)
    // update counter
    rejectNumber.innerText = Number(rejectNumber.innerText) + 1
  }
})

// delete

// Grab the delete icon for this card
const deleteIcon = card.querySelector(".delete")

// Add a click listener
deleteIcon.addEventListener("click", () => {
  card.remove()  // removes this entire card from the DOM
})

})