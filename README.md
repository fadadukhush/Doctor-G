# DOCTOR-JI

[Live demo](https://fadadukhush.github.io/Doctor-G/chat.html) · [Medication explorer](https://fadadukhush.github.io/Doctor-G/)

In the context of advancing digital healthcare, the demand for intelligent medical recommendation systems has emerged, aiming to deliver suitable medication guidance based on user symptoms and conditions. 

Link for youtube video explanation: https://youtu.be/yKo7UIOGjws


## Run the medication explorer

From the project root, start the local server with Python 3.

```sh
python3 frontend/serve.py
```

Open [Doctor Ji](http://127.0.0.1:8000). Search by condition name, filter the catalog by availability, and open individual drug reference pages. The explorer reads the complete `drugs_for_common_treatments-1.csv` export. Searches use case-insensitive condition names, including partial matches when there is no exact match. The ThirdAI model artifact is absent from the repository, so this interface uses catalog search.

## Try the symptom chat

Open [Doctor Ji Symptom Chat](http://127.0.0.1:8000/chat.html) or choose **Symptom chat** from the catalog. Type a symptom description or pick one of the six starting topics. Reply to each follow-up using the buttons or type **Yes**, **No**, or **Not sure**.

This educational prototype uses browser-side rules for symptom-topic matching and follow-ups. It may share a condition information page and the medication catalog for reference. A clinician can assess symptoms, diagnose a condition, and prescribe treatment. Messages stay in the current page and reset when it reloads.

## Deployment

GitHub Actions publishes the static demo to GitHub Pages when the frontend or catalog changes on `main`. To build the same static files locally, run `python3 frontend/serve.py --build _site`.
