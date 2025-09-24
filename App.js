const header = React.createElement('h1', { className: 'main-header' }, 'Hello, React!');

const reactDom = ReactDOM.createRoot(document.getElementById('root'));
reactDom.render(header);