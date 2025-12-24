// Import React hooks
import React, { useState, useRef, useEffect } from "react";

// Library to generate unique IDs
import uniqid from "uniqid";

// Rich text editor
import Quill from "quill";

// Assets (icons, images)
import assets from "../../assets/assets";

const AddCourse = () => {
  // Reference for Quill editor instance
  const quillRef = useRef(null);

  // Reference for editor DOM element
  const editorRef = useRef(null);

  // Course basic details
  const [courseTitle, setCourseTitle] = useState("");
  const [coursePrice, setCoursePrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [image, setImage] = useState(null);

  // Chapters and lectures
  const [chapters, setChapters] = useState([]);

  // Popup state for adding lecture
  const [showPopup, setShowPopup] = useState(false);
  const [currentChapterId, setCurrentChapterId] = useState(null);

  // Lecture form data
  const [lectureDetails, setLectureDetails] = useState({
    lectureTitle: "",
    lectureDuration: "",
    lectureUrl: "",
    isPreviewFree: false,
  });

  /* Handle chapter actions: add, remove, toggle */
  const handleChapter = (action, chapterId) => {
    if (action === "add") {
      const title = prompt("Enter Chapter Name:");

      if (title) {
        const newChapter = {
          chapterId: uniqid(),
          chapterTitle: title,
          chapterContent: [],
          collapsed: false,
          chapterOrder:
            chapters.length > 0
              ? chapters.slice(-1)[0].chapterOrder + 1
              : 1,
        };

        setChapters([...chapters, newChapter]);
      }
    }

    // Remove chapter
    else if (action === "remove") {
      setChapters(
        chapters.filter((chapter) => chapter.chapterId !== chapterId)
      );
    }

    // Collapse / expand chapter
    else if (action === "toggle") {
      setChapters(
        chapters.map((chapter) =>
          chapter.chapterId === chapterId
            ? { ...chapter, collapsed: !chapter.collapsed }
            : chapter
        )
      );
    }
  };

  /* Handle lecture actions */
  const handleLecture = (action, chapterId, lectureIndex) => {
    // Open popup to add lecture
    if (action === "add") {
      setCurrentChapterId(chapterId);
      setShowPopup(true);
    }

    // Remove lecture
    else if (action === "remove") {
      setChapters(
        chapters.map((chapter) => {
          if (chapter.chapterId === chapterId) {
            chapter.chapterContent.splice(lectureIndex, 1);
          }
          return chapter;
        })
      );
    }
  };

  /* Add lecture to selected chapter */
  const addLecture = () => {
    setChapters(
      chapters.map((chapter) => {
        if (chapter.chapterId === currentChapterId) {
          const newLecture = {
            ...lectureDetails,
            lectureOrder:
              chapter.chapterContent.length > 0
                ? chapter.chapterContent.slice(-1)[0].lectureOrder + 1
                : 1,
            lectureId: uniqid(),
          };

          chapter.chapterContent.push(newLecture);
        }
        return chapter;
      })
    );

    // Close popup and reset form
    setShowPopup(false);
    setLectureDetails({
      lectureTitle: "",
      lectureDuration: "",
      lectureUrl: "",
      isPreviewFree: false,
    });
  };

  /* Handle form submission */
  const handleSubmit = async (e) => {
    e.preventDefault();
  };

  /* Initialize Quill editor once */
  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
      });
    }
  }, []);

  return (
    // Main container
    <div className="h-screen overflow-scroll flex flex-col items-start justify-between
    md:p-8 md:pb-0 p-4 pt-8 pb-0">
      
      {/* Course form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 max-w-md w-full text-gray-500"
      >
        {/* Course title input */}
        <div className="flex flex-col gap-1">
          <p>Course Title</p>
          <input
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}
            type="text"
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500"
            required
          />
        </div>

        {/* Course description editor */}
        <div className="flex flex-col gap-1">
          <p>Course Description</p>
          <div ref={editorRef}></div>
        </div>

        {/* Price and thumbnail */}
        ...
        {/* (UI code continues — logic unchanged) */}

      </form>
    </div>
  );
};

export default AddCourse;

