import "../Styles/NikkahNama.css"

const NikkahNama = () => {
return(
    <>
     <h1>Nikkah Nama</h1>
    <form id="nikkah_nama_form" action="">
    
        <div id="nikkah_nama_container_left">

            <label htmlFor="dateofmarriage">Date of Marriage</label>
            <input type="text" name="dateofmarriage" id="dateofmarriage" placeholder="Please enter date of Marriage here..."/>
            
            <label htmlFor="groom&fathername">Groom's and Father's Name</label>
            <input type="text" name="groom&fathername" id="groomname" placeholder="Enter Groom Name here..."/>
            <input type="text" name="groom&fathername" id="groomfathername" placeholder="Enter Groom's Father Name here..."/>
            
             <label htmlFor="bridegroom&fathername">BrideGroom and Father's Name</label>
            <input type="text" name="bridegroom&fathername" id="" placeholder="Enter BrideGroom Name here..."/>
            <input type="text" name="bridegroom&fathername" id="" placeholder="Enter BrideGroom Father Name here..."/>

            <label htmlFor="groomaadharno">Groom Aadhar No.</label>
            <input type="text" name="groomaadharno" id="groomaadharno" placeholder="Enter Groom Aadhar No."/>
            
            
           
            <label htmlFor="wintnessesname&address">Witnesses Name & Address</label>
            <input type="text" name="wintnessesname&address" id="" placeholder="Enter witness Name here..."/>
            <input type="text" name="wintnessesname&address" id="" placeholder="Enter witness Address here..."/>

            <label htmlFor="vakil&fathername">Representative/Vakil & Father's Name</label>
            <input type="text" name="vakil&fathername" id="" placeholder="Enter Representative/vakil Name here..."/>
            <input type="text" name="vakil&fathername" id="" placeholder="Enter Representative/vakil's Father here..."/>

            <label htmlFor="mehrdetails">Mahr Details</label>
            <textarea name="mehrdetails" id="" placeholder="Enter Mahr details here..."></textarea>

             <label htmlFor="muajjal">Mu'ajjal / Payable Immediately Amount</label>
            <input type="number" name="muajjal" id="muajjal" placeholder="Enter the Muajjal Amount here..."/>

            <label htmlFor="groomsign">Groom's Signature</label>
            <div><p>sign space</p></div>

            <label htmlFor="groomguardiansign">Signature of Groom's Guardian</label>
            <div><p>sign space</p></div>

            <label htmlFor="wintnessessign">Signature of Witnesses</label>
            <div><p>sign space</p></div>

            <label htmlFor="qazisign">Qazi Signature</label>
            <div><p>sign space</p></div>


        </div>

        <div id="nikkah_nama_container_right">
            
            <label htmlFor="marriage_destination">Marriage Destination</label>
            <input type="text" name="marriage_destination" id="marriage_destination" placeholder="Please enter Marriage destination here"/>
            
            <label htmlFor="groomresidence&age">Groom's Residence and Age</label>
            <input type="number" name="groomresidence&age" id="" placeholder="Enter Groom's Age here..."/>
            <input type="text" name="groomresidence&age" id="" placeholder="Enter Groom's Residence here..."/>
            
            
            <label htmlFor="bridegroomresidence&age">BrideGroom's Residence and Age</label>
            <input type="number" name="bridegroomresidence&age" id="" placeholder="Enter BrideGroom's Age here..."/>
            <input type="text" name="bridegroomresidence&age" id="" placeholder="Enter BrideGroom's Residence here..."/>

            <label htmlFor="bridegroomaadharno">BrideGroom's Aadhar No.</label>
            <input type="text" name="bridegroomaadharno" id="" placeholder="Enter BrideGroom Aadhar No."/>

            <label htmlFor="secondwintnessesname&address">Second Witness Name and Address</label>
            <input type="text" name="secondwintnessesname&address" id="" placeholder="Enter witness Name here..."/>
            <input type="text" name="secondwintnessesname&address" id="" placeholder="Enter witness Address here..."/>


            <label htmlFor="vakilresidence">Representative/Vakil Residence</label>
            <input type="text" name="vakilresidence" id="" placeholder="Enter Representative/vakil residence address here..."/>

            <br />
            <br />
            <br />
            <br />
           
            <label htmlFor="muwajjal">Mu'wajjal / Payable Later Amount</label>
            <input type="number" name="muwajjal" id="muwajjal" placeholder="Enter the muwajjal Amount here..."/>
            
            <label htmlFor="bridegroomsign">BrideGroom's Signature</label>
            <div><p>sign space</p></div>

            <label htmlFor="bridegroomguardiansign">Signature of BrideGroom Guardian</label>
            <div><p>sign space</p></div>

            <label htmlFor="representativesign">Signature of Representative</label>
            <div><p>sign space</p></div>

            <label htmlFor="naibqazisignature">Naib Qazi Signature</label>
            <div><p>sign space</p></div>




        </div>
    </form>
    </>
)
}

export default NikkahNama