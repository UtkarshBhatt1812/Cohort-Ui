export default function Button({disabled } : {disabled : Boolean}){
    return(
        <span className={`rounded-2xl ${disabled ? "bg-gray-400" : "bg-green-400"} p-3 px-15 text-center`}>
            Continue 
        </span>
    )
}