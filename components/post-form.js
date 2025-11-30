'use client'
import { creatPost } from "@/lib/actions/post-actions";
import FormSubmit from "./form-submit"
import { useFormState } from "react-dom";

export default function PostForm() {

    const [formData, formAction] = useFormState(creatPost, {});
    console.log(formData);

    return (
        <form action={formAction}>
        <p className="form-control">
          <label htmlFor="title">Title</label>
          <input type="text" id="title" name="title" />
          {formData?.title && <span className="form-errors">{formData?.title}</span>}
        </p>
        <p className="form-control">
          <label htmlFor="image">Image URL</label>
          <input
            type="file"
            accept="image/png, image/jpeg"
            id="image"
            name="image"
          />
            {formData?.image && <span className="form-errors">{formData?.image}</span>}
        </p>
        <p className="form-control">
          <label htmlFor="content">Content</label>
          <textarea id="content" name="content" rows="5" />
            {formData?.content && <span className="form-errors">{formData?.content}</span>}
        </p>
        <p className="form-actions">
          <button type="reset">Reset</button>
          <FormSubmit>Create Post</FormSubmit>
        </p>
      </form>
    )
}