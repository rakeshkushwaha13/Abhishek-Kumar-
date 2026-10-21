// ==========================================
// PHOTO UPLOAD SYSTEM
// ==========================================

const photoInput =
    document.getElementById("photoInput");

const galleryContainer =
    document.getElementById("galleryContainer");


// When user selects photos

photoInput.addEventListener(
    "change",
    function () {

        const files =
            Array.from(this.files);


        if (files.length === 0) {
            return;
        }


        // Remove empty message

        const emptyGallery =
            galleryContainer.querySelector(
                ".empty-gallery"
            );


        if (emptyGallery) {
            emptyGallery.remove();
        }


        // Process every selected image

        files.forEach(function (file) {


            // Check image

            if (!file.type.startsWith("image/")) {

                alert(
                    "Please select only image files."
                );

                return;
            }


            // FileReader

            const reader =
                new FileReader();


            reader.onload =
                function (event) {


                    // Create gallery item

                    const galleryItem =
                        document.createElement(
                            "div"
                        );


                    galleryItem.className =
                        "gallery-item";


                    // Create image

                    const image =
                        document.createElement(
                            "img"
                        );


                    image.src =
                        event.target.result;


                    image.alt =
                        "Abhishek Kumar Cricket Photo";


                    // Create delete button

                    const deleteButton =
                        document.createElement(
                            "button"
                        );


                    deleteButton.className =
                        "delete-btn";


                    deleteButton.innerHTML =
                        "✕";


                    // Delete photo

                    deleteButton.addEventListener(
                        "click",
                        function () {

                            galleryItem.remove();


                            // Show empty message
                            // if no photos remain

                            if (
                                galleryContainer
                                    .children
                                    .length === 0
                            ) {

                                showEmptyGallery();

                            }

                        }
                    );


                    // Add image

                    galleryItem.appendChild(
                        image
                    );


                    // Add delete button

                    galleryItem.appendChild(
                        deleteButton
                    );


                    // Add to gallery

                    galleryContainer.appendChild(
                        galleryItem
                    );

                };


            // Read image

            reader.readAsDataURL(file);

        });


        // Reset input

        photoInput.value = "";

    }
);


// ==========================================
// EMPTY GALLERY
// ==========================================

function showEmptyGallery() {

    const emptyGallery =
        document.createElement("div");


    emptyGallery.className =
        "empty-gallery";


    emptyGallery.innerHTML = `
        📷
        <p>
            Your uploaded photos will appear here
        </p>
    `;


    galleryContainer.appendChild(
        emptyGallery
    );

}