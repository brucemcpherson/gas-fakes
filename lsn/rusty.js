import '@mcpher/gas-fakes'

const getSingle = (iterator, name) => {
  if (iterator.hasNext()) {
    return iterator.next()
  }
  throw new Error(`item '${name}' not found`)
}



const main = () => {
  ScriptApp.__platform = 'lsn'
  const folderName ='rusty'
  const folder =  getSingle (DriveApp.getFoldersByName(folderName), folderName)
  const names = {
    sheetName: 'rusty-sheet',
    slideName: 'rusty-slide',
    docName: 'rusty-text'
  }

  const result = Object.keys(names).map (k=> {
    const file = getSingle (folder.getFilesByName(names[k]), names[k])
    return {
      name: file.getName(),
      id: file.getId(),
      mimeType: file.getMimeType()
    }

  })
  console.log (result)

  // open sheet
  const sheet = SpreadsheetApp.openById(result[0].id)
  console.log (sheet.getName(), sheet.getId())

  // lets try opening again with that id
  const sheet2 = SpreadsheetApp.openById(sheet.getId())
  console.log (sheet2.getName(), sheet2.getId())

  const sheets = sheet2.getSheets()
  console.log (sheets.map (f=>f.getName()))
  sheets[0].setName ('renamed table 1')
  console.log (sheets.map (f=>f.getName()))
  const  r1 = sheets [0].getRange(1,1,1,1)
  console.log (r1.getA1Notation())

  const r2 = sheets [0].getRange(2,3,4,5)
  console.log (r2.getA1Notation())


  console.log (r2.getNumRows(), r2.getNumColumns())
  console.log (r1.getNumRows(), r2.getNumColumns())

  const r3 = sheets[0].getRange ("c2:f9")
  console.log (r3.getNumRows(), r3.getNumColumns())
  console.log (r3.getA1Notation())



}
main ()