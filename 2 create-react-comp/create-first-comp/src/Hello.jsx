function Hello(){

  let myname = 'umesh Kumar';

  let fullName = () => {
    return 'Umesh Kumar';

  }


  return <div>
    <h3>
      Hello this is the future speaking. I am a Student {fullName()}

    </h3>
  </div>

}
export default Hello;