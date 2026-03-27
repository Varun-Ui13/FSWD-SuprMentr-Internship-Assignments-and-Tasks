let usersData = [];
let postsData = [];
let isLoaded = false;
let expandedFolders = {};

const loadBtn = document.getElementById('loadBtn');
const searchInput = document.getElementById('searchInput');
const statusMessage = document.getElementById('statusMessage');
const loader = document.getElementById('loader');
const foldersContainer = document.getElementById('foldersContainer');

loadBtn.addEventListener('click', loadData);
searchInput.addEventListener('input', renderFolders);

function setStatus(text) {
  statusMessage.textContent = text;
}

function showLoader() {
  loader.classList.remove('hidden');
}

function hideLoader() {
  loader.classList.add('hidden');
}

function toggleFolder(folderId) {
  expandedFolders[folderId] = !expandedFolders[folderId];
  renderFolders();
}

function buildReadableFileName(user, post, fileNumber) {
  const typePool = [
    'Project Plan',
    'Meeting Notes',
    'Task List',
    'Progress Report',
    'Design Draft',
    'Testing Sheet'
  ];

  const topicPool = [
    'Website',
    'Mobile App',
    'Database',
    'API',
    'UI',
    'Testing'
  ];

  const typeIndex = (fileNumber - 1) % typePool.length;
  const topicIndex = (user.id + fileNumber - 1) % topicPool.length;

  return 'File ' + fileNumber + ' - ' + typePool[typeIndex] + ' (' + topicPool[topicIndex] + ') [ID ' + post.id + ']';
}

function loadData() {
  showLoader();
  setStatus('Retrieving data...');
  foldersContainer.innerHTML = '';

  Promise.all([
    fetch('https://jsonplaceholder.typicode.com/users'),
    fetch('https://jsonplaceholder.typicode.com/posts')
  ])
    .then(function (responses) {
      return Promise.all([responses[0].json(), responses[1].json()]);
    })
    .then(function (data) {
      usersData = data[0];
      postsData = data[1];
      isLoaded = true;
      hideLoader();
      setStatus('Data loaded successfully.');
      renderFolders();
    })
    .catch(function () {
      hideLoader();
      setStatus('Error loading data. Please try again.');
    });
}

function renderFolders() {
  if (!isLoaded) {
    return;
  }

  const query = searchInput.value.toLowerCase().trim();
  foldersContainer.innerHTML = '';

  for (let i = 0; i < usersData.length; i = i + 1) {
    const user = usersData[i];
    const folderId = 'folder-' + user.id;
    const isExpanded = expandedFolders[folderId];
    const folderBox = document.createElement('div');
    folderBox.className = 'folder-item';

    const folderHeader = document.createElement('div');
    folderHeader.className = 'folder-header';
    folderHeader.addEventListener('click', function() { toggleFolder(folderId); });

    const toggleIcon = document.createElement('span');
    toggleIcon.className = 'toggle-icon';
    toggleIcon.textContent = isExpanded ? '▼' : '▶';
    folderHeader.appendChild(toggleIcon);

    const folderIcon = document.createElement('span');
    folderIcon.className = 'folder-icon';
    folderIcon.textContent = '📁';
    folderHeader.appendChild(folderIcon);

    const folderName = document.createElement('span');
    folderName.className = 'folder-name';
    folderName.textContent = user.name;
    folderHeader.appendChild(folderName);

    folderBox.appendChild(folderHeader);

    if (isExpanded) {
      const fileContainer = document.createElement('div');
      fileContainer.className = 'files-container';

      const fileList = document.createElement('ul');
      fileList.className = 'file-list';

      let foundCount = 0;
      let fileNumber = 1;

      for (let j = 0; j < postsData.length; j = j + 1) {
        const post = postsData[j];

        if (post.userId !== user.id) {
          continue;
        }

        const readableTitle = buildReadableFileName(user, post, fileNumber);
        const fileTitle = readableTitle.toLowerCase();

        if (query !== '' && fileTitle.indexOf(query) === -1) {
          fileNumber = fileNumber + 1;
          continue;
        }

        const fileItem = document.createElement('li');
        fileItem.className = 'file-item';
        
        const fileIcon = document.createElement('span');
        fileIcon.className = 'file-icon';
        fileIcon.textContent = '📄';
        fileItem.appendChild(fileIcon);
        
        const fileNameSpan = document.createElement('span');
        fileNameSpan.className = 'file-name';
        fileNameSpan.textContent = readableTitle;
        fileItem.appendChild(fileNameSpan);
        
        fileList.appendChild(fileItem);
        foundCount = foundCount + 1;
        fileNumber = fileNumber + 1;
      }

      if (foundCount === 0) {
        const emptyText = document.createElement('p');
        emptyText.className = 'empty';
        emptyText.textContent = 'No files found in this folder.';
        fileContainer.appendChild(emptyText);
      } else {
        fileContainer.appendChild(fileList);
      }

      folderBox.appendChild(fileContainer);
    }

    foldersContainer.appendChild(folderBox);
  }
}
