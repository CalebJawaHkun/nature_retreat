import { ClickScreen, Output } from "./Subcomps";
import useGlobalContext from "../Contexts/GlobalContext";
import '../styles/home.css'
import useSFXBGContext from "../Contexts/SFXBGContext";

export default function Home() {

    const { setIndex } = useGlobalContext()
    const { SFXFuncs } = useSFXBGContext()

    return (
        <ClickScreen cb={() => {
            setIndex(1)
            SFXFuncs.Select()
        }} addedclass="home">
                <h1 className="title"> <span> Welcome to Serenity </span> </h1>
                <Output txt="
                Take a deep breath, relax, and get ready to explore a world designed just for you. 
                        In this nature retreat, each path you choose leads to a new activity to help ease your mind and lift your spirit.
                        Let's begin your path to relaxation. Click Start to Continue~ 
                "/>
                <p>  <span className="start"> Click to Start </span> </p>
        </ClickScreen>
    )
}