import './App.css'
{/**
  
  const fileSystem = {
  id: 1,
  name: "root",
  type: "folder",
  children: [
    {
      id: 2,
      name: "Dokumenty",
      type: "folder",
      children: [
        { id: 3, name: "CV.pdf", type: "file", size: "245 KB" },
        { id: 4, name: "List motywacyjny.docx", type: "file", size: "128 KB" }
      ]
    },
    {
      id: 5,
      name: "Zdjęcia",
      type: "folder",
      children: [
        { id: 6, name: "wakacje.jpg", type: "file", size: "2.1 MB" },
        { id: 7, name: "rodzina.png", type: "file", size: "1.8 MB" }
      ]
    },
    {
      id: 8,
      name: "readme.txt",
      type: "file",
      size: "1 KB"
    }
]
};*/}


function App() {

  return (
    <>
      <div id='folder' onClick={Show}>test</div>
      <table id='tak'>
        <tr>
          <th>FileName: 67</th>
          <th>26.01.2025</th>
          <th>File type: txt</th>
        </tr>
        <tr>
          <th>FileName: Yes</th>
          <th>21.09.2022</th>
          <th>File type: xaml</th>
        </tr>
        <tr>
          <th>FileName: yippie</th>
          <th>Wczoraj</th>
          <th>File type: torrent</th>
        </tr>

      </table>
    </>

  )
}
function Show() {
  const pokaz = document.getElementById("tak")
   if (pokaz) {
                pokaz.style.opacity
            }

}

export default App
