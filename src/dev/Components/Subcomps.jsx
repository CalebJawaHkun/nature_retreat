import '../styles/Subcomps.css'
import { back, left, cross, trash, home} from '../../assets/Uicomp/Uicomp-barrel'

const Button = ({cb = null, txt, className}) => 
    <button className={`button scale ${className}`} onClick={cb}> {txt} </button>

const ClickScreen = ({children, cb = null, addedclass = ''}) => {
    return (
        <div className='click-screen' onClick={cb}>
            <CompContainer addedclass={`${addedclass}`} seperate={false}>
                {children}
            </CompContainer>
        </div>
    )
}
const CompContainer = ({children, addedclass = '', seperate = true}) => {
    return (
        <div className={`comp-container ${addedclass} ${seperate ? 'seperate' : ''}`}>
            {children}
        </div>
    )
}

const Output = ({txt}) => 
    <div className="output"> <p> {txt} </p> </div>

const NextCharacter = ({next, cb = null}) => {
    const txt = next ? 'next' : 'prev'

    return (
        <div className={`nextchar ${txt}`} onClick={cb}> 
            <img src={left} title={txt} alt={txt}/>
        </div>
    )
}

const CloseX = ({cb = null, di}) => 
    <div 
    onClick={cb} 
    className='close scale'
    style={{width: di, height: di}}> 
        <img src={cross} title='Cross' alt='Cross'/>
    </div>
    
const Return = ({cb = null, className=''}) => 
    <div onClick={cb} className={`return scale ${className}`}> 
        <img src={back} title='Return' alt='Return'/>
    </div>

const Trash = ({cb = null, className=''}) => 
    <div onClick={cb} className={`trash scale ${className}`}>
        <img src={trash} title='Trash' alt='Trash'/>
    </div>

const ToHome = ({cb = null, className=''}) => 
    <div onClick={cb} className={`tohome scale ${className}`}>
        <img src={home} title='ToHome' alt='ToHome'/>
    </div>

export {
    Button, CompContainer, Output, NextCharacter, Return, ClickScreen, CloseX, Trash, ToHome
}