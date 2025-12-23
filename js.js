let count = 0;
let newNoteInput = document.querySelector('.new-note__input');
let mainUl = document.querySelector('.main__ul');
let mainStr;
let form = document.querySelector('#form');
let mainTotalTasks = document.querySelector('.main__total-tasks');
let mainEmptyList = document.querySelector('.main__empty-list');
let mainManage = document.querySelector('.main__manage');
let SearchInputValue;
let menuAll = document.querySelector('.all');
let menuComplete = document.querySelector('.complete');
let menuIncomplete = document.querySelector('.incomplete');

function addNote() {
  let newNote = document.getElementById('newNote');
  document.getElementById('buttonNewNote').addEventListener('click', () => {
    modal.classList.add('modal');
    newNote.style.display = 'block';
    newNoteInput.focus();
  });

  document.addEventListener('click', (event) => {
    if (document.getElementById('buttonNewNote').contains(event.target)) {
      return;
    }

    if (
      !event.target.closest('#newNote') ||
      event.target === document.querySelector('.new-note__cancel') ||
      event.target === document.querySelector('.new-note__apply')
    ) {
      newNote.style.display = 'none';
      modal.classList.remove('modal');
    }
    if (
      event.target === document.querySelector('.new-note__apply') &&
      !newNoteInput.value == ''
    ) {
      createLi();
    }
  });

  document.querySelector('.new-note').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      newNote.style.display = 'none';
      modal.classList.remove('modal');
      if (newNoteInput.value === '') {
      } else createLi();
    }
  });
}

function createLi() {
  mainEmptyList.style.display = 'none';
  document.querySelector('.main__list').style.display = 'block';
  mainUl.innerHTML += ` <div class='main__str'> <label for="${count}" class="main__label"><input class='main__input' type="checkbox" id='${count}'/> <li>${newNoteInput.value}</li></label><div class="main__icons"><img class="edit" src="img/512x512bb.jpg" alt="edit"><img class="cart" src="img/delete-203.png" alt="cart"></div></div>`;
  count++;
  let allMainStr = document.querySelectorAll('.main__str');
  mainStr = allMainStr[allMainStr.length - 1];

  for (let prop of mainUl.children) {
    prop.style.display = 'flex';

    if (prop.querySelector('.myChecked')) {
      prop.querySelector('.main__input').setAttribute('checked', 'checked');
    }
    if (!newNoteInput.value.includes(form.value)) {
      prop.style.display = 'none';
    }
    if (menuComplete) {
      if (menuComplete.classList.contains('on')) {
        filterChecked('flex', 'none');
      }
    }
  }

  newNoteInput.value = '';

  mainManage.style.display = 'flex';

  setTotalTasks();
}

function editNote() {
  let newInput;
  let copy;
  mainUl.addEventListener('click', (event) => {
    function giveChecked() {
      let label = event.target.closest('label');
      if (event.target.classList.contains('main__input')) return;
      if (label) {
        document
          .getElementById(label.getAttribute('for'))
          .classList.toggle('myChecked');
      }
    }
    giveChecked();

    mainStr = event.target.closest('.main__str');

    let copy2 = mainStr.innerHTML;

    if (event.target.closest('.edit')) {
      copy = mainStr.innerHTML;

      let insideLi = copy.slice(
        copy.indexOf('<li>') + 4,
        copy.indexOf('</li>')
      );

      mainStr.innerHTML = `  <label for="${count}" class="main__label"> <input class='main__input' type="checkbox" id='${count}'/><input id='new-input' value='${insideLi}'/></label><div class="main__icons"><span class='main__accept'>✓</span ><span class='main__decline'>X</span>`;

      newInput = document.getElementById('new-input');
      let value = newInput.value;
      newInput.value = '';
      newInput.value = value;
      newInput.focus();
    } else if (event.target.closest('.cart')) {
      mainStr.innerHTML = '';
      showEmpty();
      let check;
      function makeUndo() {
        check = true;
        let num = 4;
        let undo = document.querySelector('.undo');
        if (window.timer) {
          undo.style.display = 'none';
          clearInterval(timer);
        }

        window.timer = setInterval(() => {
          undo.innerHTML = undo.innerHTML.slice(2);
          if (num === 0) {
            undo.style.display = 'none';
            undo.innerHTML = `5 ` + undo.innerHTML;
            clearInterval(timer);
          } else undo.innerHTML = `${num} ` + undo.innerHTML;
          num--;
        }, 1000);

        undo.style.display = 'block';

        undo.addEventListener('click', () => {
          mainStr.innerHTML = copy2;

          undo.style.display = 'none';
          mainEmptyList.style.display = 'none';
          mainManage.style.display = 'flex';
          setTotalTasks();
          if (mainStr.querySelector('.myChecked')) {
            mainStr
              .querySelector('.main__input')
              .setAttribute('checked', 'checked');
          }
        });
      }
      makeUndo();
      setTotalTasks();
    }
  });
  function clickAccept() {
    mainStr.innerHTML =
      copy.slice(0, copy.indexOf('<li>') + 4) +
      newInput.value +
      copy.slice(copy.indexOf('</li>'));
    if (newInput.value === '') {
      mainStr.innerHTML = '';
      showEmpty();
      setTotalTasks();
    }
  }
  document.querySelector('.main__list').addEventListener('click', (event) => {
    if (event.target === document.querySelector('.main__accept')) {
      clickAccept();
    } else if (event.target === document.querySelector('.main__decline')) {
      mainStr.innerHTML = copy;
    }
  });

  if (mainUl) {
    mainUl.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        clickAccept();
      }
    });
  }
}

function filter() {
  function filterSearch() {
    form.addEventListener('input', (event) => {
      SearchInputValue = event.target.value;
      if (mainUl) {
        for (let prop of mainUl.children) {
          if (
            prop.innerHTML
              .slice(
                prop.innerHTML.indexOf('<li>') + 4,
                prop.innerHTML.indexOf('</li>')
              )
              .includes(event.target.value)
          ) {
            prop.style.display = 'flex';
          } else prop.style.display = 'none';

          if (menuComplete.classList.contains('on')) {
            prop.style.display = 'none';
          }

          if (menuIncomplete.classList.contains('on')) {
            prop.style.display = 'none';
          }
        }
      }
    });
  }
  filterSearch();

  function filterMenu() {
    let headerUl = document.querySelector('.header__ul');
    headerUl.addEventListener('click', (event) => {
      if (mainUl) {
        let headerP = document.querySelector('.header__p');

        if (event.target === menuAll) {
          menuComplete.classList.remove('on');
          menuIncomplete.classList.remove('on');
          headerP.innerHTML = 'All';

          for (let prop of mainUl.children) {
            if (SearchInputValue) {
              if (prop.innerHTML.includes(SearchInputValue)) {
                prop.style.display = 'flex';
                alert(2);
              } else prop.style.display = 'none';
            } else prop.style.display = 'flex';
          }
        }
        if (event.target === menuComplete) {
          filterChecked('flex', 'none');
          menuIncomplete.classList.remove('on');
          menuComplete.classList.add('on');
          headerP.innerHTML = 'Complete';
        }
        if (event.target === menuIncomplete) {
          filterChecked('none', 'flex');
          menuComplete.classList.remove('on');
          menuIncomplete.classList.add('on');
          headerP.innerHTML = 'Inomplete';
        }
      }
    });
  }
  filterMenu();
}

function filterChecked(display1, display2) {
  for (let prop of mainUl.children) {
    if (prop.querySelector('.main__input').checked) {
      prop.style.display = `${display1}`;
    } else prop.style.display = `${display2}`;
    if (SearchInputValue) {
      if (prop.innerHTML.includes(SearchInputValue)) {
        prop.style.display = 'flex';
      } else {
        prop.style.display = 'none';
      }
    }
  }
}

function setTotalTasks() {
  mainTotalTasks.innerHTML = `Total Tasks: ${
    mainUl.querySelectorAll('li').length
  }`;
}

function deleteAllTasks() {
  let deleteAllBtn = document.querySelector('.main__delete-all');
  deleteAllBtn.addEventListener('click', () => {
    mainUl.innerHTML = '';
    showEmpty();
  });
}

function showEmpty() {
  let temp;
  for (let prop of mainUl.children) {
    if (prop.innerHTML !== '') temp = true;
  }
  if (!temp) {
    mainManage.style.display = 'none';
    mainEmptyList.style.display = 'block';
  }
}

addNote();
editNote();
filter();
deleteAllTasks();
