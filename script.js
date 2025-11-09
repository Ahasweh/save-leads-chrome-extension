
let myLeads = []
let myOldLeads =[]
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
// 1. Store the delete button in a deleteBtn variable

const deleteBtn =document.getElementById("delete-btn")
const tabBtn = document.getElementById("tab-btn")
const allTabsBtn =document.getElementById("allTabs-btn")

 



tabBtn.addEventListener('click',function(){


    chrome.tabs.query({active: true, currentWindow : true}, function(tabs){

        myLeads.push(tabs[0].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
        })

})


allTabsBtn.addEventListener("click", function(){
      
    chrome.tabs.query({ currentWindow : true}, function(tabs){

        for (let x=0; x<tabs.length; x++){
        myLeads.push(tabs[x].url)
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        render(myLeads)
    }
    })
})
const leadsFromLocalStorage = JSON.parse( localStorage.getItem("myLeads") )

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    render(myLeads)
}

function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        listItems += `
            <li>
                <a target='_blank' href='${leads[i]}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems  
}

// 2. Listen for double clicks on the delete button (google it!)

deleteBtn.addEventListener("dblclick",function(){
    localStorage.clear()
    myLeads =[]
    render(myLeads)

    })

// 3. When clicked, clear localStorage, myLeads, and the DOM


inputBtn.addEventListener("click", function() {
    myLeads.push(inputEl.value)
    inputEl.value = ""
    localStorage.setItem("myLeads", JSON.stringify(myLeads) )
    render(myLeads)
})


