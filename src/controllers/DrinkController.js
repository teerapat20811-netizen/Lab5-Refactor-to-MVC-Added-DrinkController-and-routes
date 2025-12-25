module.exports = {
    // 1. ดูข้อมูลเครื่องดื่มทั้งหมด (index)
    index (req, res) {
        res.send('เรียกข้อมูล Menu เครื่องดื่มทั้งหมด')
    },

    // 2. ดูข้อมูลเครื่องดื่มรายตัว (show)
    show (req, res) {
        res.send("ดูข้อมูล Menu เครื่องดื่ม id: " + req.params.id)
    },

    // 3. สร้างเครื่องดื่มใหม่ (create)
    create (req, res) {
        res.send("ทำการสร้าง Menu เครื่องดื่ม: " + JSON.stringify(req.body))
    },

    // 4. แก้ไขข้อมูลเครื่องดื่ม (update)
    update (req, res) {
        res.send("ทำการแก้ไข Menu เครื่องดื่ม id: " + req.params.id + " ด้วยข้อมูล: " + JSON.stringify(req.body))
    },

    // 5. ลบข้อมูลเครื่องดื่ม (delete) - *แก้ชื่อ function เป็น delete หรือ remove ตามที่ routes เรียกใช้*
    delete (req, res) {
        res.send('ทำการลบ Menu เครื่องดื่ม id: ' + req.params.id)
    }
}