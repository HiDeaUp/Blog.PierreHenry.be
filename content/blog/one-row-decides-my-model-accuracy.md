+++
title = "I Swapped Two Lines in My CSV. My Accuracy Went From 0% to 100%."
slug = "one-row-decides-my-model-accuracy"
date = "2027-01-01T13:04:41+00:00"
draft = false
description = "I kept the same seed and swapped two rows in my Python example. Find out which record decided the score and why it never appeared in either SHAP plot."
summary = "I’d like to show you how I got 100% with my little Python project. Would you mind keeping an eye on the 45-year-old for me?"
tags = ["Python", "scikit-learn", "machine learning", "SHAP", "software testing"]
priority = true
priority_topics = ["tech"]
original_title = "LEARN WITH A REAL-WORLD PROJECT GLM Pipeline scikit-learn + SHAP + PDF"
source_youtube = "https://www.youtube.com/watch?v=50q_Wx6Ihb4"
+++

If you’ve got a presentation to do this afternoon, would you mind trying something for me?

Open [my CSV file](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project/blob/78a024e806aac92622de33574115a66e934bbb3b/data/sample.csv). Leave the first line alone. That’s where I’ve got the column names. Take the 45-year-old and swap places with the 50-year-old. Save the file.

There you go. I’ve gone from 0% to 100% accuracy.

Would you like me to send you the PDF now?

Actually, before you say yes, I’d quite like to show you the first one as well.

## You can read the whole file before I finish explaining the first column

In [the video, at about a minute and three quarters](https://youtube.com/watch?v=50q_Wx6Ihb4&t=103s), I’m explaining how I save the model with Joblib. Then I open the sample file, mention age, income and balance and move on to ReportLab. I even take the time to show you how to put a bit of space between two paragraphs in my PDF.

I think I went a little bit too quickly over the CSV. Here’s the whole thing.

```csv {linenos=false}
age,income,balance,default
25,50000,2000,0
45,80000,5000,1
35,62000,3000,0
50,90000,7000,1
```

You’ve finished reading it already, haven’t you? I’ll use the ages to keep track of our four example records.

{{< figure src="/images/blog/one-chocolate-by-the-keyboard.webp" alt="A single chocolate on the table between my white keyboard and a coffee cup." title="Would you like half?" caption="I’ve put one aside for you. Would you mind sharing it with four people? – Photo by Pierre-Henry" >}}

If you’ve followed [my first exercise](/blog/how-to-build-your-first-glm-in-python-without-getting-lost/), you’ve already loaded a CSV with pandas. This time I’d like you to keep the little numbers pandas puts down the left-hand side. I’m going to use those as my row numbers, starting at zero.

In [this particular project](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project/blob/78a024e806aac92622de33574115a66e934bbb3b/src/glm_pipeline.py#L59-L75), I use logistic regression. I keep 20% of the records aside to see how well the model does on data it hasn’t seen during training.

Twenty per cent of four comes to 0.8. With this split, scikit-learn rounds that up to one whole person. I’m quite pleased about that. I’d have had a wee bit of difficulty deciding which part of the 45-year-old to leave out.

## Can you keep an eye on the 45-year-old?

If you fancy trying it, run this from the root of [the project](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project/tree/78a024e806aac92622de33574115a66e934bbb3b). You only need pandas and scikit-learn for this bit. I used pandas 2.3.3, NumPy 2.0.2 and scikit-learn 1.6.1. I’ve kept [the model settings](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project/blob/78a024e806aac92622de33574115a66e934bbb3b/src/glm_pipeline.py#L21-L24) and the split in the project. Both copies of the data live in memory, so you can leave your CSV alone.

```python {linenos=false}
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

df = pd.read_csv("data/sample.csv")
features = ["age", "income", "balance"]

for order in ([0, 1, 2, 3], [0, 3, 2, 1]):
    rows = df.iloc[order]
    X = rows[features]
    y = rows["default"]
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    model = LogisticRegression(max_iter=1000).fit(X_train, y_train)
    print("Trained on:", X_train.index.tolist())
    print("Tested on:", X_test.index.tolist())
    print("Expected:", y_test.item(), "Predicted:", model.predict(X_test).item())
    print("Accuracy:", model.score(X_test, y_test))
```

Here’s what I got.

```text {linenos=false}
Trained on: [3, 0, 2]
Tested on: [1]
Expected: 1 Predicted: 0
Accuracy: 0.0
Trained on: [1, 0, 2]
Tested on: [3]
Expected: 1 Predicted: 1
Accuracy: 1.0
```

If you have a little look at the original file, the 45-year-old in this example has an income of 80,000 and a balance of 5,000. That’s row 1, as I’ve started counting from zero. I know the answer is 1 because I can see it in the last column. The model gave me 0.

How many mistakes have I made? One. How many opportunities did I give it to make a mistake? One as well.

If you run the full project, you might also get a few warnings from scikit-learn. I did. For instance, how would you calculate the proportion of my positive predictions that were correct when I didn’t make a single positive prediction on that first run?

I can already hear you saying, “Pierre-Henry, I thought you told me to set `random_state=42` so that I’d get the same split as you.”

Have another look. It’s taken the **second position** on both occasions. I’ve moved somebody else into that position. Pandas has very kindly kept the original index for me, which is why you can see a 3 in the second lot of results.

And where’s the 45-year-old gone?

Back into my training data. I’ve actually given the second model the answer to the question the first one got wrong. I then asked it a different question. Both people happen to have a 1 in the last column.

I’d be fairly embarrassed to ring you up and tell you I’d improved the model.

## Would you mind showing me that person on your graph?

This is the bit that made me go back to [my PDF code](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project/blob/78a024e806aac92622de33574115a66e934bbb3b/src/glm_pipeline.py#L36-L57).

At the end of the video I’m having a bit of difficulty remembering what SHAP stands for. I’m quite happy to look it up again. What I’d find a wee bit more embarrassing is to stand in front of you, point to a graph and spend ten minutes explaining why the model got the 45-year-old’s prediction wrong.

You’d only have to ask me to point to that person on my graph.

```python {linenos=false}
y_pred = model.predict(X_test)
```

A few lines further down, [what did I pass to my plotting function](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project/blob/78a024e806aac92622de33574115a66e934bbb3b/src/glm_pipeline.py#L63-L75)?

```python {linenos=false}
explain_model(model, X_train)
```

There are three records going into [that function](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project/blob/78a024e806aac92622de33574115a66e934bbb3b/src/glm_pipeline.py#L26-L34). I use them as the background for the explainer and I ask it to explain those same three records. The fourth one, the only one I used to calculate my accuracy, is missing.

I ran the project twice, with a separate copy of the CSV each time. I went back to the first page of each PDF and read the accuracy line all the way across. I got 0.00 in the first one and 1.00 in the second. At the very end of both lines, under *support*, I’ve got a **1**.

There’s my entire test set. I’ve given it considerably less space on the page than my two headings for the graphs.

If you run the full script yourself, create the `models` and `outputs` directories first. Keep a copy of the first PDF before you run it again. Both runs write to the very same filename, `outputs/report.pdf`.

## Do you still want me to send you the PDF?

I’d make a small change to the first page. Just underneath the title, I’d put **one record tested**. I’d print the original row number, the expected value and the prediction, exactly as we did above. I’d put “Training data” above both graphs.

If you’d like an explanation for the one prediction, keep the training data as the background and ask the explainer about `X_test`. I’d give that one row its own little heading. Mind you, you could explain the prediction beautifully and I’d still want a good deal more data before drawing any conclusions about how well the model works.

Before you go, there’s a little exercise I’d like you to try. Replace the line starting with `for order` in the example above with the following two lines. Leave the rest of the code as it is.

```python {linenos=false}
for order in ([1, 0, 2, 3], [0, 1, 2, 3],
              [0, 2, 1, 3], [0, 3, 2, 1]):
```

That way, everybody gets to sit out once. Each time, you fit a fresh model on the other three. It’s a rather long-winded way of doing [leave-one-out cross-validation](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.LeaveOneOut.html) on four records. I wanted you to see exactly who had to leave the room each time. Four invented records make a handy software test. They’re much too few to tell you how this would perform on new people.

I got predictions of 0, 0, 0 and 1, in that order. The 45-year-old is still the only one I got wrong. I could put 75% in big bold letters on the cover now. I think I’ll leave the four lines in. You’ve managed to remember who I got wrong all the way down to the bottom of the article. How on earth would you have worked that out from 75%?

Four rows are quite handy for checking that my code works. I wouldn’t use them to estimate how often it’ll get the next thousand cases right.

---

Before you send somebody your next report, do me a favour. Ask them how many records went into the score. If they have to ring you to find out, I’d love to see how you’d redo that first page. You can leave me a comment under [the recording on my YouTube channel](https://youtube.com/watch?v=50q_Wx6Ihb4) or send me your version of [the code](https://github.com/pH-7/GLM-with-sklearn-joblib-and-SHAP-project). Happy GLM!
