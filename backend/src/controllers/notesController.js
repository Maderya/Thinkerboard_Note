import Note from "../models/Note.js"

export async function getAllNotes(_, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);
    } catch (error) {
        console.error("Error: ", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) return res.status(404).json({ message: "Note not found !" });
        res.json(note);

    } catch (error) {
        console.error("Error in getNoteById Controller", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export async function createNote(req, res) {
    try {
        const { title, content } = req.body;
        const note = new Note({ title, content });

        const savedNote = await note.save();
        res.status(201).json({ savedNote })
    } catch (error) {
        console.error("Error in createNote Controller", error);
        res.status(500).json({ message: "Internal server error" });

    }
}

export async function updateNote(req, res) {
    try {
        // get new title and/or content from user
        const { title, content } = req.body;

        // find notes id and update it new new tittle and /or content from user
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true });

        // conditional if the notes not found
        if (!updatedNote) return res.status(404).json({ message: "Notes not found" })

        // send status if update successfully
        res.status(200).json({ message: "Note update successfully" });
    } catch (error) {
        console.error("Error in updateNote Controller", error);
        res.status(500).json({ message: "Internal server error" });

    }

}

export async function deleteNote(req, res) {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) return res.status(404).json({ message: "Notes not found" })
        res.status(200).json({ message: "Note Deleted Successfully" });

    } catch (error) {
        console.error("error in deleteNote Controller", error);
        res.status(500).json({ message: "Internal Server Error" });

    }
}