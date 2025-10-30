import foto1 from './assets/images/Photo.jpeg'
import foto2 from './assets/images/Photo2.jpeg'
import foto3 from './assets/images/Photo3.jpeg'
import foto4 from './assets/images/Photo4.jpeg'
import foto5 from './assets/images/Photo5.jpeg'
import foto6 from './assets/images/Photo6.jpeg'

import './App.css';

function Gambar(props) {
    return (
        <>
            <img 
                src={props.src} 
                alt="" 
                style={{ width: '350px' }} 
                className="border rounded-1 img-fluid shadow-sm hero-item"
            />
        </>
    )
}

function App() {
    const heroMLBB = [
        { src: foto1, name: 'foto 1' },
        { src: foto2, name: 'foto 2' },
        { src: foto3, name: 'foto 3' },
        { src: foto4, name: 'foto 4' },
        { src: foto5, name: 'foto 5' },
        { src: foto6, name: 'foto 6' },

    ];

    return (
        <div className="container">
            <h1 className="bg-primary text-light text-center w-50 mx-auto rounded-3 border border-3 border-black    ">
                List Gambar
            </h1> 
            <div className="row mt-4">
                {heroMLBB.map((hero, index) => (
                    <div 
                        key={index} 
                        className="col-4 d-flex flex-column align-items-center mb-3 hero-container"
                        style={{ cursor: 'pointer' }}
                    >
                        <Gambar src={hero.src} />
                        <p 
                            className="bg-dark text-white border fw-bold p-2 text-center hero-name"
                            style={{ width: '350px' }}
                        >
                            {hero.name}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}


export default App;
