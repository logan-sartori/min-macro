
const signin = async (info) => {
    const res = await fetch("http://localhost:3000/api/signin/", {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(info)
    })
    return res.json();
};

const register = async (info) => {
    fetch("http://localhost:3000/api/register/", {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(info)
    });
};

export { signin, register };