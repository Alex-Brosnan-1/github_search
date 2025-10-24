import {useEffect, useState} from 'react'
import './App.css'

function App()
{
    const [users, setUsers] = useState<{login:string, avatar_url:string}[]>([]);
    const [toSearch, setToSearch] = useState<string>("Default");
    const [newSearch, setNewSearch] = useState<string>("");


    useEffect(() =>
    {

        const url = "https://api.github.com/search/users?q="+toSearch+"+in:login";
        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setUsers(data.items)
            })
            .catch((error) => console.log(error));
    }, [toSearch]);


  return (
    <>
      <div className="search">
          <input className="search_input" id="search" type="text" placeholder="Type here to search" value={newSearch} onChange={(e) => setNewSearch(e.target.value)}/>
          <button className="search_button" onClick={()=>{
              if(newSearch.length>0) {
                  setToSearch(newSearch);
              }
          }}>Search</button>
      </div>
      <div className="users">
          {
              users.map(user => <User name={user.login} image={user.avatar_url}/>)
          }

      </div>
    </>
  )
}

function User({ name, image }:{ name: string; image: string })
{
    const styleUser =
        {
            display: "flex",
            flexDirection: "row",
            justifyContent: "left",
            alignItems: "center",
            paddingBottom: "60px"
        }

        const styleImage =
            {
                marginRight: "40px",
                aspectRatio: "1/1",
                width: "160px",
                border: "1px black solid"
            }

    return (
        <div className="user" style={styleUser}>
            <img className="user_image" src={image} style={styleImage} />
            <h2 className="user_name">{name}</h2>
        </div>
    )
}

export default App
