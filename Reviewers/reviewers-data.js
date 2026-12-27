// Reviewer Library data — lists every reviewer PDF in this folder.
// Structure: trimesters -> subjects -> topics -> reviewers (title, file path, grade).
// File paths are relative to this folder (Reviewers/).
// To add a new reviewer: save the PDF into "<Nth> Trimester/<Subject>/", add an
// entry to the right topic below (or a new topic/subject/trimester), then just
// refresh index.html — no other changes needed.

const REVIEWER_DATA = [
  {
    "id": "t1",
    "name": "1st Trimester",
    "subjects": [
      {
        "id": "araling-panlipunan",
        "name": "Araling Panlipunan",
        "icon": "🌏",
        "topics": [
          {
            "name": "Aralin 1: Ang Kinalalagyan ng Pilipinas",
            "reviewers": [
              {
                "title": "Aralin 1 - Ang Kinalalagyan ng Pilipinas",
                "file": "1st Trimester/Araling Panlipunan/Aralin 1 - Ang Kinalalagyan ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 2: Ang Pambansang Teritoryo ng Pilipinas",
            "reviewers": [
              {
                "title": "Aralin 2 - Ang Pambansang Teritoryo ng Pilipinas",
                "file": "1st Trimester/Araling Panlipunan/Aralin 2 - Ang Pambansang Teritoryo ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 3: Ang Klima at Panahon ng Pilipinas",
            "reviewers": [
              {
                "title": "Aralin 3 - Ang Klima at Panahon ng Pilipinas",
                "file": "1st Trimester/Araling Panlipunan/Aralin 3 - Ang Klima at Panahon ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 4: Ang Heograpiyang Pisikal ng Pilipinas",
            "reviewers": [
              {
                "title": "Aralin 4 - Ang Heograpiyang Pisikal ng Pilipinas",
                "file": "1st Trimester/Araling Panlipunan/Aralin 4 - Ang Heograpiyang Pisikal ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "english",
        "name": "English",
        "icon": "📖",
        "topics": [
          {
            "name": "Trimester Reviewer",
            "reviewers": [
              {
                "title": "English 4 - 1st Trimester General Reviewer (Lessons 1-10)",
                "file": "1st Trimester/English/English 4 - 1st Trimester General Reviewer (Lessons 1-10).pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "filipino",
        "name": "Filipino",
        "icon": "✏️",
        "topics": [
          {
            "name": "Aralin 1: Talasalitaan, Denotasyon at Konotasyon",
            "reviewers": [
              {
                "title": "Aralin 1A - Paglinang ng Talasalitaan",
                "file": "1st Trimester/Filipino/Aralin 1A - Paglinang ng Talasalitaan - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 1B - Denotasyon at Konotasyon",
                "file": "1st Trimester/Filipino/Aralin 1B - Denotasyon at Konotasyon - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 1C - Paggamit ng Wastong Salita",
                "file": "1st Trimester/Filipino/Aralin 1C - Paggamit ng Wastong Salita - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 2: Onomatopeya",
            "reviewers": [
              {
                "title": "Aralin 2 - Onomatopeya",
                "file": "1st Trimester/Filipino/Aralin 2 - Onomatopeya - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 3: Pangatnig",
            "reviewers": [
              {
                "title": "Aralin 3 - Pangatnig",
                "file": "1st Trimester/Filipino/Aralin 3 - Pangatnig - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 4: Pangngalan",
            "reviewers": [
              {
                "title": "Aralin 4A - Kayarian ng Pangngalan",
                "file": "1st Trimester/Filipino/Aralin 4A - Kayarian ng Pangngalan - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 4B - Uri ng Pangngalang Pambalana",
                "file": "1st Trimester/Filipino/Aralin 4B - Uri ng Pangngalang Pambalana - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 5: Hugnayang Pangungusap",
            "reviewers": [
              {
                "title": "Aralin 5 - Hugnayang Pangungusap",
                "file": "1st Trimester/Filipino/Aralin 5 - Hugnayang Pangungusap - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "science",
        "name": "Science",
        "icon": "🔬",
        "topics": [
          {
            "name": "Science Process Skills & Attitudes",
            "reviewers": [
              {
                "title": "Lesson 1.1 - Basic Science Process Skills",
                "file": "1st Trimester/Science/Lesson 1.1 - Basic Science Process Skills - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Lesson 1.2 - Scientific Attitudes",
                "file": "1st Trimester/Science/Lesson 1.2 - Scientific Attitudes - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Lesson 1.3 - Integrated Science Process Skills",
                "file": "1st Trimester/Science/Lesson 1.3 - Integrated Science Process Skills - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Science Inventions",
            "reviewers": [
              {
                "title": "Lesson 1.4 - Science Inventions",
                "file": "1st Trimester/Science/Lesson 1.4 - Science Inventions - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Skeletal System",
            "reviewers": [
              {
                "title": "Lesson 1.6 - Skeletal System",
                "file": "1st Trimester/Science/Lesson 1.6 - Skeletal System - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Muscular System",
            "reviewers": [
              {
                "title": "Lesson 1.7 - Muscular System",
                "file": "1st Trimester/Science/Lesson 1.7 - Muscular System - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Digestive System",
            "reviewers": [
              {
                "title": "Lesson 1.8 - Digestive System",
                "file": "1st Trimester/Science/Lesson 1.8 - Digestive System - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "t2",
    "name": "2nd Trimester",
    "subjects": [
      {
        "id": "araling-panlipunan",
        "name": "Araling Panlipunan",
        "icon": "🌏",
        "topics": [
          {
            "name": "Aralin 5: Ang Heograpiyang Pantao ng Pilipinas",
            "reviewers": [
              {
                "title": "Aralin 5 - Ang Heograpiyang Pantao ng Pilipinas",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 5 - Ang Heograpiyang Pantao ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 5B - Mga Pangkat-Etnolingguwistiko ng Pilipinas",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 5B - Mga Pangkat-Etnolingguwistiko ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 6: Mga Pinagkukunang Yaman ng Bansa",
            "reviewers": [
              {
                "title": "Aralin 6 - Mga Pinagkukunang Yaman ng Bansa",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 6 - Mga Pinagkukunang Yaman ng Bansa - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 7: Mga Gawaing Pangkabuhayan ng Pilipinas",
            "reviewers": [
              {
                "title": "Aralin 7 - Mga Gawaing Pangkabuhayan ng Pilipinas",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 7 - Mga Gawaing Pangkabuhayan ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 8: Mga Hamon at Pagtugon sa mga Gawaing Pangkabuhayan ng Bansa",
            "reviewers": [
              {
                "title": "Aralin 8 - Mga Hamon at Pagtugon sa mga Gawaing Pangkabuhayan ng Bansa",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 8 - Mga Hamon at Pagtugon sa mga Gawaing Pangkabuhayan ng Bansa - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 9: Ang Likas-Kayang Pag-unlad at ang mga Hamon sa Pagkamit Nito",
            "reviewers": [
              {
                "title": "Aralin 9 - Ang Likas-Kayang Pag-unlad at ang mga Hamon sa Pagkamit Nito",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 9 - Ang Likas-Kayang Pag-unlad at ang mga Hamon sa Pagkamit Nito - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 10: Mga Gawaing Nagsusulong sa Likas-Kayang Pag-unlad",
            "reviewers": [
              {
                "title": "Aralin 10 - Mga Gawaing Nagsusulong sa Likas-Kayang Pag-unlad",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 10 - Mga Gawaing Nagsusulong sa Likas-Kayang Pag-unlad - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 11: Mga Elemento ng Pagkabansa",
            "reviewers": [
              {
                "title": "Aralin 11 - Mga Elemento ng Pagkabansa",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 11 - Mga Elemento ng Pagkabansa - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 12: Ang Pamahalaan ng Pilipinas",
            "reviewers": [
              {
                "title": "Aralin 12 - Ang Pamahalaan ng Pilipinas",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 12 - Ang Pamahalaan ng Pilipinas - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 15: Ang Pangkalahatang Serbisyong Pampubliko ng Pamahalaan",
            "reviewers": [
              {
                "title": "Aralin 15 - Ang Pangkalahatang Serbisyong Pampubliko ng Pamahalaan",
                "file": "2nd Trimester/Araling Panlipunan/Aralin 15 - Ang Pangkalahatang Serbisyong Pampubliko ng Pamahalaan - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "english",
        "name": "English",
        "icon": "📖",
        "topics": [
          {
            "name": "Lesson 5: Simple Tenses, Voice, and Objects",
            "reviewers": [
              {
                "title": "Lesson 5 - Simple Tenses, Voice, and Objects",
                "file": "2nd Trimester/English/Lesson 5 - Simple Tenses, Voice, and Objects - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Trimester Reviewer",
            "reviewers": [
              {
                "title": "English 4 - 2nd Trimester Reviewer (Lessons 1-10)",
                "file": "2nd Trimester/English/English 4 - 2nd Trimester Reviewer (Lessons 1-10).pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "filipino",
        "name": "Filipino",
        "icon": "✏️",
        "topics": [
          {
            "name": "Aralin 1: Pang-uri at Bahagi ng Kuwento",
            "reviewers": [
              {
                "title": "Aralin 1A - Pagkilala sa Pang-uri",
                "file": "2nd Trimester/Filipino/Aralin 1A - Pagkilala sa Pang-uri - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 1B - Kayarian ng Pang-uri",
                "file": "2nd Trimester/Filipino/Aralin 1B - Kayarian ng Pang-uri - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 1C - Pang-uring Pamilang",
                "file": "2nd Trimester/Filipino/Aralin 1C - Pang-uring Pamilang - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 1D - Bahagi ng Kuwento",
                "file": "2nd Trimester/Filipino/Aralin 1D - Bahagi ng Kuwento - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 2–3: Tayutay, Opinyon at Reaksyon, at Pandiwa",
            "reviewers": [
              {
                "title": "Aralin 2-3 - Tayutay, Opinyon at Reaksyon, at Pandiwa",
                "file": "2nd Trimester/Filipino/Aralin 2-3 - Tayutay, Opinyon at Reaksyon, at Pandiwa - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 3: Pandiwa",
            "reviewers": [
              {
                "title": "Aralin 3A - Pandiwa at Paglalapi",
                "file": "2nd Trimester/Filipino/Aralin 3A - Pandiwa at Paglalapi - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 3B - Pandiwang Pawatas",
                "file": "2nd Trimester/Filipino/Aralin 3B - Pandiwang Pawatas - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Aralin 3C - Pandiwang Perpektibo at Katatapos",
                "file": "2nd Trimester/Filipino/Aralin 3C - Pandiwang Perpektibo at Katatapos - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 4: Pang-abay",
            "reviewers": [
              {
                "title": "Aralin 4 - Pang-abay",
                "file": "2nd Trimester/Filipino/Aralin 4 - Pang-abay - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Aralin 5: Mga Panghalip",
            "reviewers": [
              {
                "title": "Aralin 5 - Mga Panghalip",
                "file": "2nd Trimester/Filipino/Aralin 5 - Mga Panghalip - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "math",
        "name": "Math",
        "icon": "➗",
        "topics": [
          {
            "name": "Lesson 2.1: MDAS Rule (Order of Operations)",
            "reviewers": [
              {
                "title": "Lesson 2.1 - MDAS Rule",
                "file": "2nd Trimester/Math/Lesson 2.1 - MDAS Rule - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.2: Kinds of Fractions",
            "reviewers": [
              {
                "title": "Lesson 2.2 - Kinds of Fractions",
                "file": "2nd Trimester/Math/Lesson 2.2 - Kinds of Fractions - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.3: Changing Improper Fractions to Mixed Numbers and Vice Versa",
            "reviewers": [
              {
                "title": "Lesson 2.3 - Improper Fractions and Mixed Numbers",
                "file": "2nd Trimester/Math/Lesson 2.3 - Improper Fractions and Mixed Numbers - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.4: Plotting Fractions on the Number Line",
            "reviewers": [
              {
                "title": "Lesson 2.4 - Plotting Fractions on the Number Line",
                "file": "2nd Trimester/Math/Lesson 2.4 - Plotting Fractions on the Number Line - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.5: Comparing and Ordering Dissimilar Fractions",
            "reviewers": [
              {
                "title": "Lesson 2.5 - Comparing and Ordering Fractions",
                "file": "2nd Trimester/Math/Lesson 2.5 - Comparing and Ordering Fractions - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.6: Equivalent Fractions",
            "reviewers": [
              {
                "title": "Lesson 2.6 - Equivalent Fractions",
                "file": "2nd Trimester/Math/Lesson 2.6 - Equivalent Fractions - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.7: Factors and Multiples",
            "reviewers": [
              {
                "title": "Lesson 2.7 - Factors and Multiples",
                "file": "2nd Trimester/Math/Lesson 2.7 - Factors and Multiples - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.8: Reducing Fractions to Lowest Terms",
            "reviewers": [
              {
                "title": "Lesson 2.8 - Reducing Fractions to Lowest Terms",
                "file": "2nd Trimester/Math/Lesson 2.8 - Reducing Fractions to Lowest Terms - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.9: Addition and Subtraction of Similar Fractions",
            "reviewers": [
              {
                "title": "Lesson 2.9 - Adding and Subtracting Similar Fractions",
                "file": "2nd Trimester/Math/Lesson 2.9 - Adding and Subtracting Similar Fractions - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Lesson 2.10: Addition and Subtraction of Dissimilar Fractions",
            "reviewers": [
              {
                "title": "Lesson 2.10 - Adding and Subtracting Dissimilar Fractions",
                "file": "2nd Trimester/Math/Lesson 2.10 - Adding and Subtracting Dissimilar Fractions - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "science",
        "name": "Science",
        "icon": "🔬",
        "topics": [
          {
            "name": "Circulatory System",
            "reviewers": [
              {
                "title": "Lesson 2.1 - Circulatory System",
                "file": "2nd Trimester/Science/Lesson 2.1 - Circulatory System - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Respiratory System",
            "reviewers": [
              {
                "title": "Lesson 2.2 - Respiratory System",
                "file": "2nd Trimester/Science/Lesson 2.2 - Respiratory System - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Plants: The Shoot System & Endemic Trees",
            "reviewers": [
              {
                "title": "Lesson 2.3 - Plants Shoot System",
                "file": "2nd Trimester/Science/Lesson 2.3 - Plants Shoot System - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Lesson 2.3B - Philippine Endemic Trees",
                "file": "2nd Trimester/Science/Lesson 2.3B - Philippine Endemic Trees - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Living Things and Their Habitat",
            "reviewers": [
              {
                "title": "Lesson 2.4 - Living Things and Their Habitat",
                "file": "2nd Trimester/Science/Lesson 2.4 - Living Things and Their Habitat - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Life Cycle of Animals and Humans",
            "reviewers": [
              {
                "title": "Lesson 2.5A - Life Cycle of Animals",
                "file": "2nd Trimester/Science/Lesson 2.5A - Life Cycle of Animals - Reviewer.pdf",
                "grade": "Grade 4"
              },
              {
                "title": "Lesson 2.5B - Life Cycle of Humans",
                "file": "2nd Trimester/Science/Lesson 2.5B - Life Cycle of Humans - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Forces and Magnetism (Lessons 2.6–2.7)",
            "reviewers": [
              {
                "title": "Lesson 2.6-2.7 - Forces and Magnets",
                "file": "2nd Trimester/Science/Lesson 2.6-2.7 - Forces and Magnets - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          },
          {
            "name": "Learning and Development Theories",
            "reviewers": [
              {
                "title": "Theories of Learning and Development - Bandura, Bowlby, Skinner, Piaget",
                "file": "2nd Trimester/Science/Theories of Learning and Development - Bandura, Bowlby, Skinner, Piaget - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      },
      {
        "id": "christian-living",
        "name": "Christian Living",
        "icon": "✝️",
        "topics": [
          {
            "name": "Lessons 1-3: Gospels, Jesus' Ministry, De La Salle & Lasallian History",
            "reviewers": [
              {
                "title": "Christian Living 4 - Lessons 1-3 (Four Gospels; Jesus' Mission and Ministry; St. John Baptist De La Salle; Lasallian Family in the Philippines)",
                "file": "2nd Trimester/Christian Living/Christian Living 4 - Lessons 1-3 - Reviewer.pdf",
                "grade": "Grade 4"
              }
            ]
          }
        ]
      }
    ]
  }
];
