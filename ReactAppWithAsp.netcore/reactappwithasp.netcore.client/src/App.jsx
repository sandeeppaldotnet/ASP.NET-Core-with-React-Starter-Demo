import { useEffect, useState } from 'react';
import './App.css';

function App() {
    const [forecasts, setForecasts] = useState();
    const [data, setData] = useState();

    useEffect(() => {
        populateWeatherData();
        sampledata();
    }, []);

    const contents = forecasts === undefined
        ? <p><em>Loading... Please refresh once the ASP.NET backend has started. See <a href="https://aka.ms/jspsintegrationreact">https://aka.ms/jspsintegrationreact</a> for more details.</em></p>
        :<><div>
      <h1>Hello from React inside ASP.NET Core!</h1>
    </div> <table className="table table-striped" aria-labelledby="tableLabel">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Temp. (C)</th>
                    <th>Temp. (F)</th>
                    <th>Summary</th>
                </tr>
            </thead>
            <tbody>
                {forecasts.map(forecast =>
                    <tr key={forecast.date}>
                        <td>{forecast.date}</td>
                        <td>{forecast.temperatureC}</td>
                        <td>{forecast.temperatureF}</td>
                        <td>{forecast.summary}</td>
                    </tr>
                )}
            </tbody>
            </table>
            <table className="table table-striped" aria-labelledby="tableLabel">
                <thead>
                    <tr>
                        <th>Data</th>
                        
                    </tr>
                </thead>
                <tbody>
                    {data && data.length > 0 ? (
                        data.map((d, index) => (
                            <tr key={index}>
                                <td>{d}</td>
                              
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4">Loading...</td>
                        </tr>
                    )}
                </tbody>
            </table>

        </>;

    return (
        <div>
            <h1 id="tableLabel">Weather forecast</h1>
            <p>This component demonstrates fetching data from the server.</p>
            {contents}
        </div>
    );
    
    async function populateWeatherData() {
        const response = await fetch('weatherforecast');
        if (response.ok) {
            const data = await response.json();
            setForecasts(data);
        }
    }
    async function sampledata() {
        try {
            const response = await fetch('https://localhost:7290/api/SampleData');
            if (response.ok) {
                const result = await response.json();
                console.log(result);
                setData(result);
            } else {
                console.error('Failed to fetch sample data');
            }
        } catch (error) {
            console.error('Error fetching sample data:', error);
        }
    }

    
}

export default App;