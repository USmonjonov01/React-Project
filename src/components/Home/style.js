import styled, { keyframes } from "styled-components";

import Plus from "../../assets/Icons/plus.svg?react"
import Edit from "../../assets/Icons/edit.svg?react"
import Trash from "../../assets/Icons/trash.svg?react"
import Save from "../../assets/Icons/save.svg?react"
import Close from "../../assets/Icons/close.svg?react"
const Icons = styled.div``;

Icons.Plus = styled(Plus)`
width: 25px;
`;

Icons.Edit = styled(Edit)`
width: 16px;
`;

Icons.Trash = styled(Trash)`
width: 16px;
`;

Icons.Save = styled(Save)`
width: 20px;
`;

Icons.Close = styled(Close)`
width: 20px;
`;



const Wrap = styled.div`
width: 1300px;
height: 100px;
background-color: #efe5fe;
border-radius: 15px 15px 0 0;
display: flex;
align-items: center;
justify-content: space-between;
gap: 12px;
padding: 5px 25px;
`

const Button = styled.button`
padding: 12px 20px;
border: none;
border-radius: 8px;
color: white;
background-color: #8b68f5;
display: flex;
align-items: center;
gap: 15px;
font-size: 17px;
cursor: pointer;
transition-duration: 0.4s;

&:hover{
background-color: #9673fc;
transform: scale(1.07);
box-shadow: 0 0 15px grey;
}

&:active{
background-color: #845dfa;
transform: scale(0.95);
}
`;

const Table = styled.table`
width: 1300px;
padding: 10px;
`;
const Thead = styled.thead`
height: 45px;
color: grey;
font-size: 18px;
font-weight: 600;
`;
const Tbody = styled.tbody`
height: 40px;
text-align: center;
`;
const Tr = styled.tr`
border-bottom: 1px solid grey;
padding: 25px 5px;
`;
const Th = styled.th``;
const Td = styled.td`
font-weight: 500;
${({ type }) => {
        if (type == "action") {
            return {
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                gap: "5px",
                padding: "5px",
            }
        } else if (type == "balans") {
            return {
                color: "darkgreen",
            }
        } else {
            return {
                fontSize: "16px",
            }
        }
    }}
`;

const ActionBtn = styled.button`
padding: 5px 15px;
border-radius: 5px;
color: white;
font-size 18px;
display: flex;
align-items: center;
gap: 15px;
border: none;
cursor: pointer;
transition-duration: 0.4s;

&:hover{
box-shadow: 0 0 6px grey;
transform: scale(1.07);
}

&:active{
transform: scale(0.9);
}

${({ id }) => {

        switch (id) {
            case "edit":
                return {
                    backgroundColor: "lightgreen",
                    border: "2px solid green",
                    color: "green",
                }
            case "delete":
                return {
                    backgroundColor: "pink",
                    border: "2px solid red",
                    color: "red",
                }
            case "cancel":
                return {
                    backgroundColor: "#efefefe",
                    border: "2px solid grey"
                }
            case "save":
                return {
                    backgroundColor: "lightblue",
                    border: "2px solid #296ccb"
                }
        }
    }}
`;



const AddActionForm = styled.form`
width: 1300px;
height: 80px;
background-color: #efe5fe;
border-radius: 0 0  15px 15px;
display: flex;
justify-content: center;
align-items: center;
flex-wrap: wrap;
gap: 20px;
padding: 5px 10px;
animation-name: Form;
animation-duration: 1.3s;

@keyframes Form{
from{
opacity: 0;
height: 0;
}

to{
opacity: 1;
height: 80px;
}

}
`;

const ActionInput = styled.input`
width: 200px;
padding: 10px 25px;
font-size: 16px;
border: 2px solid #6804fd91;
outline: none;
border-radius: 12px;
transition-duration: 0.4s;
animation-duration: 1.2s;
animation-name: Inp;

@keyframes Inp{

from{
opacity: 0;
padding: 0;
}

to{
opacity: 1;
padding: 10px 25px;
}

}

&:focus{
border: 2px solid #6804fd;
}
`;

const ActionButton = styled.button`
padding: 8px 30px;
border: none;
color: white;
background-color: ${({ id }) => id == "create" ? "#92caff" : "#fe3b3b"};
font-size: 14px;
border-radius: 8px;
cursor: pointer; 
transition-duration: 0.4s;
animation-duration: 1.2s;
animation-name: Btn;

&:hover{
background-color: ${({ id }) => id == "create" ? "#99caf8" : "#f65353"};
transform: scale(1.1);
box-shadow: 0 0 15px grey;
}  

&:active{
background-color: ${({ id }) => id == "create" ? "#6fa8de" : "#ee3737"};
transform: scale(0.95);
}

@keyframes Btn{

from{
opacity: 0;
padding: 0;
}

to{
opacity: 1;
padding: 8px 30px;
}
}

`;

function EditSaveInput(id) {
    if (id == "title" && id == "number" && id == "balans" && id == "date" && id == "teacher") {
        return {
            padding: "6px 12px",
            border: "1px solid blue",
            outline: "none",
            fontSize: "14px",
            borderRadius: " 8px"
        }
    }
}

const EditInput = styled.input`
${EditSaveInput()}
`;

const FilterWrap = styled.div`
width: 1300px;
height: 40px;
background-color: #f7f2ff;
border-radius: 10px;
padding: 10px 20px;
display: flex;
justify-content: space-around;
align-items: center;
gap: 20px;
`;

const Select = styled.select`
padding: 5px 5px;
border-radius: 6px;
border: none;
outline: none;
font-size: 15px;
text-align: center;
`;

const Option = styled.option`
outline: none;
border: none;
`;

const FilterInput = styled.input`
padding: 5px 20px;
border: none;
outline: none;
border-radius: 6px;
font-size: 14px;
color: grey;
background-color: #ffffff;
transition-duration: 0.3s;


&:focus{
border: 2px solid #9f81e8
}
`;


export { Wrap, Button, Icons, Table, Thead, Tbody, Tr, Th, Td, ActionBtn, AddActionForm, ActionInput, ActionButton, EditInput, FilterWrap, Select, Option,FilterInput }