

export default function ListItem(props) {

  
  return (
    <li
      onClick={()=>{
        props.handleChecked(props.id)
      }}> {props.item}
    </li>
  );
}
