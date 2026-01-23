Project 6
=========


1) how to maintain the shared variable in a project?
2) How to set value to the shared variable?
3) How to manage the shared variable?
4) useEffect() - execute set of statements during the page onload



1) localstorage - to handle the value in all pages (shared variable in a project)
 		onChange={(e) => {
                    setMessage(e.target.value);
                    localStorage.setItem("msg", e.target.value);
		    localStorage.setItem("msg1", e.target.value);

                }}

2) res = localStorage.getItem("msg1");

3) method to run during page load

 useEffect(() => {
        alert(localStorage.getItem("msg"));      
    }, []);



