import { ActionBtn, ActionButton, ActionInput, AddActionForm, Button, Icons, Table, Tbody, Td, Th, Thead, Tr, Wrap, EditInput, FilterWrap, Select, Option, FilterInput, } from "./style";
import { useEffect, useState } from "react";
function Home() {
    const API = "https://692ad7047615a15ff24dd69e.mockapi.io/Students"
    const [arr, setArr] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [student, setStudent] = useState({});
    const [editValue, setEditValue] = useState({});

    const getFetchData = () => {
        fetch(API)
            .then((res) => res.json())
            .then((res) => {
                setArr(res)
            })
    }

    useEffect(() => {
        getFetchData()
    }, []);


    function ActionAdd(e) {
        e.preventDefault();
        setShowForm(value => !value)
    }

    function CloseActionForm(e) {
        e.preventDefault();
        let Alert = confirm("Siz aniq bu malumotni kiritmaysizmi?")
        if (Alert) {
            setShowForm(false)
        } else {
            return Alert;
        }
    }


    const getStudentAction = ({ target: { value, name } }) => {
        setStudent(obj => ({ ...obj, [name]: value }));
    };


    const addFetchData = (data) => {
        fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }).then((res) => {
            if (res.status >= 200 && res.status < 300) getFetchData()
        })
    }


    const addStudentAction = (e) => {
        e.preventDefault();

        if (student?.title?.length >= 5 && student?.number?.length >= 7 && student?.teacher?.length >= 5 && student?.date?.length >= 5 && student?.balans?.length >= 4) {
            const newStudent = {
                ...student,
                edit: false
            };

            addFetchData(newStudent)
            setStudent({});
            setShowForm(false);
        } else {
            alert("Malumotlar kam iltimos to'liq malumot kiriting!")
        }
    };



    const EditAction = (edit_ID) => {
        let newArr = arr.map((obj) => {
            if (obj.id === edit_ID) {
                setEditValue(obj);
                return { ...obj, edit: true };
            }
            return { ...obj, edit: false };
        });

        setArr(newArr);
        localStorage.setItem("AllData", JSON.stringify(newArr));
    };



    const EditInputAction = ({ target: { value, id } }) => {
        setEditValue(val => ({ ...val, [id]: value }));
    }


    const editSaveAction = (save_ID) => {
        let conFirm = confirm("Siz rostanham bu student malumotini yangilamoqchimisiz?");

        if (conFirm) {
            let newArr = arr.map((obj) =>
                obj.id === save_ID
                    ? { ...editValue, id: save_ID, edit: false }
                    : obj
            );

            setArr(newArr);
            localStorage.setItem("AllData", JSON.stringify(newArr));
        } else {
            CancelAction(save_ID);
        }
    };


    const DeleteAction = async function (Del_ID) {
        try {
            let conFirm = confirm("Siz rostanham bu student malumotlarini o'chirmoqchimisiz?")
            if (conFirm) {
                const result = await fetch(`${API}/${Del_ID}`, {
                    method: "DELETE"
                });
                let newArr = result.filter((obj) => obj.id !== Del_ID)
                setArr(newArr);
                getFetchData()
            } else {
                return confirm;
            }

        } catch (error) {
            console.log(error);
        } finally {
            getFetchData()
        }
    }


    const CancelAction = (cancel_ID) => {
        let conFirm = confirm("Siz bu student malumotini aniq yangilamaysizmi?")

        if (conFirm) {
            let newArr = arr.map((obj) => obj.id === cancel_ID ? { ...obj, edit: false } : obj);
            setArr(newArr);
        } else {
            return
        }
    }

    function filterAction({ target: { value } }) {
        let newArr = arr.filter((obj) => obj.title.toLowerCase().trim().includes(value.toLowerCase().trim())) || obj
        setArr(newArr)
    }



    function ChangeSelect({ target: { value } }) {
        if (value === "Ustoz" || value === "Raqam" || value === "Sana") {
            setArr(arr);
            return;
        }
        let newArr = arr.filter(obj => obj.teacher === value || obj.number === value || obj.date === value);
        setArr(newArr);
    }





    return <>
        <Wrap>
            <h1>Talabalar Ro'yxati</h1>
            <Button onClick={ActionAdd} type="click"> <Icons.Plus></Icons.Plus> Talaba Qo'shish </Button>
        </Wrap>

        <br />
        {
            showForm ? (
                <AddActionForm>
                    <ActionInput type="text" placeholder="Enter name..." required onChange={getStudentAction} name="title" />
                    <ActionInput type="number" placeholder="Enter number..." required onChange={getStudentAction} name="number" />
                    <ActionInput type="number" placeholder="Enter balans..." required onChange={getStudentAction} name="balans" />
                    <ActionInput type="text" placeholder="Enter date..." required onChange={getStudentAction} name="date" />
                    <ActionInput type="text" placeholder="Enter teacher..." required onChange={getStudentAction} name="teacher" />
                    <ActionButton id="create" onClick={addStudentAction}>
                        <Icons.Save />
                    </ActionButton>
                    <ActionButton onClick={CloseActionForm} id="close">
                        <Icons.Close />
                    </ActionButton>
                </AddActionForm>
            )
                : <></>
        }
        <br />
        <FilterWrap>
            <Select onChange={ChangeSelect}>
                <Option>Ustoz</Option>
                {arr.map((obj) => {
                    return <Option key={obj.id}>
                        {obj.teacher}
                    </Option>
                })}
            </Select>

            <FilterInput type="search" placeholder="O'quvchi ismi..." onChange={filterAction} />

            <Select onChange={ChangeSelect}>
                <Option>Raqam</Option>
                {arr.map((obj) => {
                    return <Option key={obj.id}>
                        {obj.number}
                    </Option>
                })}
            </Select>

            <Select onChange={ChangeSelect}>
                <Option>Sana</Option>
                {arr.map((obj) => {
                    return <Option key={obj.id}>
                        {obj.date}
                    </Option>
                })}
            </Select>
        </FilterWrap>

        <Table style={{ borderCollapse: 'collapse', border: "none", width: '100%' }}>
            <Thead>
                <Tr >
                    <Th>№</Th>
                    <Th>O'quvchining ismi</Th>
                    <Th>Telefon Raqam</Th>
                    <Th>Balans</Th>
                    <Th>Qo'shilgan sana</Th>
                    <Th>O'qituvchi</Th>
                    <Th>Tahrirlash</Th>
                </Tr>
            </Thead>

            <Tbody>
                {
                    arr.map((obj, i) => {
                        return <Tr key={obj.id}>
                            <Td>{i + 1}</Td>
                            <Td>{obj.edit ? <EditInput defaultValue={obj.title} onChange={EditInputAction} id="title" /> : obj.title}</Td>
                            <Td>+998 {obj.edit ? <EditInput defaultValue={obj.number} onChange={EditInputAction} id="number" /> : obj.number}</Td>
                            <Td style={obj.balans <= 0 ? { color: "red" } : { color: "green" }}>{obj.edit ? <EditInput defaultValue={obj.balans} type="number" onChange={EditInputAction} id="balans" /> : obj.balans} so'm</Td>
                            <Td>{obj.edit ? <EditInput defaultValue={obj.date} onChange={EditInputAction} id="date" /> : obj.date}</Td>
                            <Td>{obj.edit ? <EditInput defaultValue={obj.teacher} onChange={EditInputAction} id="teacher" /> : obj.teacher}</Td>

                            <Td type="action">
                                {obj.edit ? (
                                    <div className="SaveAndCancel">
                                        <ActionBtn id="save" onClick={() => editSaveAction(obj.id)}>
                                            <Icons.Save />
                                        </ActionBtn>
                                        <ActionBtn id="cancel" onClick={() => CancelAction(obj.id)} >
                                            <Icons.Close />
                                        </ActionBtn>
                                    </div>
                                ) :
                                    <>
                                        <ActionBtn id="edit" onClick={() => EditAction(obj.id)}>
                                            <Icons.Edit />
                                        </ActionBtn>
                                        <ActionBtn id="delete" onClick={() => DeleteAction(obj.id)} >
                                            <Icons.Trash />
                                        </ActionBtn>
                                    </>

                                }
                            </Td>
                        </Tr>

                    })

                }


            </Tbody>
        </Table>
    </>
}

export default Home;