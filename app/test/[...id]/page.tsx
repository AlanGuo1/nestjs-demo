"use client"
import { useParams } from "next/navigation";
export default function Id() {
    const params = useParams()
    console.log(params)
    const id = params.id

    return (
        <div >
            <h2>Id=={id}</h2>
        </div>
    );
}
