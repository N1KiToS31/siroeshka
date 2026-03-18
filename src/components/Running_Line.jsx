import '../styles/running_line.css';
import running_line from '../resources/running.svg'

export default function RunningLine() {
    return (
        <div className="running-line">
            <div className="running-line__container">
                <img src={running_line} />
                <img src={running_line} />
                <img src={running_line} />
                <img src={running_line} />
            </div>
        </div>
    );
}

