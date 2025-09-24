import { useEffect, useReducer, useState } from "react";
import { CompContainer, Return, Button, CloseX, Trash } from "./Subcomps";
import useGlobalContext from "../Contexts/GlobalContext";
import useSFXBGContext from "../Contexts/SFXBGContext";
import { note } from "../../assets/Uicomp/Uicomp-barrel";
import '../styles/Note.css'

export default function Notebook() {
    const {SFXFuncs} = useSFXBGContext()
    const {setIndex, pageIndex, setTS, setBMVisibility} = useGlobalContext()
    useEffect(() => {
        setTS(pageIndex)
        
    }, [])

    let [book, setBook] = useReducer(
        (prev, action) => {

            const {type, payload} = action

            if(type==='reset') 
                return ['']
            
            if(type==='setnew')
                return payload
            
            // page
            let {index, newContent} = payload
            let newBook = [...prev]
            newBook[index] = newContent
            return newBook
        
        }
        , ['']
    )

    let [title, setTitle] = useState('')

    let [pIndex, nextPage] = useReducer(
        (pre, isNext) => {
            SFXFuncs.PageFlip()
            return isNext ? pre + 1 : Math.max(0, pre - 1)
        }  
        , 0
    )

    // books = { title: book,... }
    let [books, setBooks] = useReducer((pre, action) => {
        // payload: title || {title:book}
        const {type, payload} = action

        if(type==='del') {
            const {[payload] : _, ...rest} = pre
            return rest
        }

        if(type==='set') return ({...pre, ...payload})
    }, {})
    useEffect(() => {
        let localBooks = localStorage.getItem('books')
        localBooks && setBooks({type: 'set', payload: JSON.parse(localBooks)})
    }, [])
    useEffect(() => {
        localStorage.setItem('books', JSON.stringify(books))
    }, [books])

    // an index that will be used to show whichever the user chooses to edit.
    let [currentPage, setCP] = useState('')
    useEffect(() => {
        if(currentPage) {
            setBook({type:'setnew', payload: books[currentPage]})
            setTitle(currentPage)
        }
            
    }, [currentPage])

    const setContent = (E, index) => {
        let newContent = E.target.value 
        if (newContent.length < 650)
            setBook({type: 'page', payload: {index, newContent}})
        else
            nextPage(true)       
    }

    const submitContent = () => {
        setCP(title)
        const tosubmit = {[title]: book}
        setBooks({type: 'set', payload: tosubmit})
        SFXFuncs.Select()
    }

    const deleteContent = (E, title) => {
        E.stopPropagation()
        console.log(`Title: ${title}`)
        setBooks({type: 'del', payload: title})
    }

    const Quit = () => {
        setIndex(2)
        setBMVisibility(true)
        SFXFuncs.Cancel()
    }
    
    return (
        <CompContainer addedclass="note-container">
                <Contents books={books} CP={currentPage} setCP={setCP} deleteContent={deleteContent}/>
                <h2> Write Your Heart Out~ </h2>
                <div className="notebook" style={{backgroundImage: `url(${note})`}}>
                    <textarea
                    maxLength="30"
                    className="input header"
                    placeholder="Whats would the title be?"
                    value={title}
                    onChange={E => setTitle(E.target.value)}/>
                    <textarea
                    className="input body"
                    placeholder="Write Your diary Here~"
                    value={book[pIndex] ?? ''}
                    onChange={E => setContent(E, pIndex)}/>
                    <div className="pageNum"> <h3> {pIndex + 1} </h3></div>
                </div>
                <div className="notecontrol">
                    <Button txt="Previous" 
                    className={`bookCtrlBtn ${!pIndex ? 'invisbut' : ''}`}
                    cb={() => nextPage(false)}/>
                    <Button txt="Submit" className="bookCtrlBtn" cb={submitContent}/>
                    <Button txt="Next Page" className="bookCtrlBtn" cb={nextPage}/>
                </div>
                <Return className="note-return" cb={Quit}/>
        </CompContainer>
    )
}

function Contents({books, CP, setCP, deleteContent}) {

    const {SFXFuncs} = useSFXBGContext()

    let [isVis, revert] = useReducer(pre => {
        SFXFuncs.Click()
        return !pre
    }, false)
    // books = { title: book,... }

    const transform = cb => {
        let entries = Object.entries(books)
        return entries.length>0 ? 
            entries.map(cb)
            :
            <h2 className="content"> Start Submitting Contents! </h2>
    }
       
    return (
        <>
            {
            isVis ? 
            <div className="contents-con note-toleft">
                <h3> Contents </h3>
                {transform(([title], k) => {
                    const isSelected = title===CP

                    return <div 
                    className={`content ${isSelected && 'selected'}`}
                    key={title} 
                    onClick={() => !isSelected && setCP(title)}>
                        <p> {k<10 ? `0${k+1}`:k+1} </p>
                        <p> {title} </p>
                        <Trash cb={E => deleteContent(E, title)}/>
                    </div>
                }
                    
                )} 
                <CloseX cb={revert} di={30}/>
            </div>
            :
            <Button cb={revert} txt="Contents" className={"content-but note-toleft"}/>}
        </>  
    )
}